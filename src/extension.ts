// extension.ts - Extensão VSCode para ordenar props React por tamanho
import * as vscode from "vscode";

interface PropInfo {
  text: string;
  length: number;
  startIndex: number;
  endIndex: number;
}

interface ObjectProperty {
  text: string;
  length: number;
  isSpread: boolean;
}

/**
 * Função para extrair e ordenar props JSX por tamanho
 */
function sortJSXPropsByLength(text: string): string {
  // Primeiro ordena propriedades dentro de objetos
  let result = sortObjectPropertiesInProps(text);

  // Depois ordena as props do elemento
  const jsxElementRegex = /<(\w+)(\s+[^>]*?)(\s*\/?>)/g;

  return result.replace(
    jsxElementRegex,
    (match, tagName, propsSection, closing) => {
      if (!propsSection?.trim()) {
        return match;
      }

      // Parse de props mais robusto
      const props = parseJSXProps(propsSection);

      if (props.length <= 1) {
        return match;
      }

      // Ordena as props por tamanho (menor para maior)
      const sortedProps = [...props].sort((a, b) => a.length - b.length);

      // Reconstrói com formatação adequada
      const sortedPropsString = sortedProps.map((p) => p.text).join(" ");

      return `<${tagName} ${sortedPropsString}${closing}`;
    }
  );
}

/**
 * Função para ordenar propriedades dentro de objetos em props JSX
 */
function sortObjectPropertiesInProps(text: string): string {
  // Regex para encontrar props com objetos: prop={{...}}
  const objectPropRegex = /(\w+)=\{\{([^{}]*(?:\{[^}]*\}[^{}]*)*)\}\}/g;

  return text.replace(objectPropRegex, (match, propName, objectContent) => {
    const sortedContent = sortObjectProperties(objectContent);
    return `${propName}={{${sortedContent}}}`;
  });
}

/**
 * Ordena propriedades dentro de um objeto
 */
function sortObjectProperties(objectContent: string): string {
  const properties = parseObjectProperties(objectContent);

  if (properties.length <= 1) {
    return objectContent;
  }

  // Separa spreads de propriedades normais
  const spreads = properties.filter((p) => p.isSpread);
  const normalProps = properties.filter((p) => !p.isSpread);

  // Ordena propriedades normais por tamanho
  const sortedNormalProps = [...normalProps].sort(
    (a, b) => a.length - b.length
  );

  // Coloca propriedades ordenadas primeiro, depois spreads (rest elements) no final
  const allSorted = [...sortedNormalProps, ...spreads];

  // Reconstrói com formatação adequada
  return formatObjectProperties(allSorted, objectContent);
}

/**
 * Parse de propriedades de objeto
 */
function parseObjectProperties(content: string): ObjectProperty[] {
  const properties: ObjectProperty[] = [];

  // Remove espaços e quebras de linha para análise
  const cleanContent = content.replace(/\s+/g, " ").trim();

  // Regex para spreads: ...identifier
  const spreadRegex = /\.\.\.[\w.]+/g;
  let match;

  const usedRanges: Array<{ start: number; end: number }> = [];

  // Captura spreads primeiro
  while ((match = spreadRegex.exec(cleanContent)) !== null) {
    const start = match.index;
    const end = start + match[0].length;

    properties.push({
      text: match[0].trim(),
      length: match[0].trim().length,
      isSpread: true,
    });

    usedRanges.push({ start, end });
  }

  // Reset regex
  spreadRegex.lastIndex = 0;

  // Regex para propriedades normais: key: value ou key
  const propRegex = /(\w+):\s*[^,}]+|\w+(?=\s*[,}])/g;

  while ((match = propRegex.exec(cleanContent)) !== null) {
    const start = match.index;
    const end = start + match[0].length;

    // Verifica se não sobrepõe com spreads
    const isOverlapping = usedRanges.some(
      (range) =>
        (start >= range.start && start < range.end) ||
        (end > range.start && end <= range.end) ||
        (start < range.start && end > range.end)
    );

    if (!isOverlapping) {
      const propText = match[0].trim();
      properties.push({
        text: propText,
        length: propText.length,
        isSpread: false,
      });
    }
  }

  return properties;
}

/**
 * Formata propriedades do objeto mantendo estrutura original
 */
function formatObjectProperties(
  properties: ObjectProperty[],
  originalContent: string
): string {
  // Se o conteúdo original tem quebras de linha, mantém formatação multilinha
  const hasLineBreaks = originalContent.includes("\n");

  if (hasLineBreaks) {
    const indentMatch = /\n(\s+)/.exec(originalContent);
    const baseIndent = indentMatch ? indentMatch[1] : "  ";

    const formattedProps = properties
      .map((p) => `${baseIndent}${p.text}`)
      .join(",\n");
    return `\n${formattedProps}\n${baseIndent.slice(2)}`;
  } else {
    // Formato inline
    return properties.map((p) => p.text).join(", ");
  }
}
function parseJSXProps(propsSection: string): PropInfo[] {
  const props: PropInfo[] = [];

  // Regex que captura diferentes tipos de props, incluindo objetos complexos
  const propPatterns = [
    // props com objetos: prop={{...}}
    /(\w+)=\{\{[^{}]*(?:\{[^}]*\}[^{}]*)*\}\}/g,
    // props com valores entre chaves simples: prop={value}
    /(\w+)=\{[^}]*\}/g,
    // props com strings: prop="value" ou prop='value'
    /(\w+)=["'][^"']*["']/g,
    // props booleanas: prop
    /(?:^|\s)(\w+)(?=\s|$|\/?>)/g,
    // props spread: {...spread}
    /\{\.\.\.[\w.]+\}/g,
  ];

  const usedRanges: Array<{ start: number; end: number }> = [];

  for (const pattern of propPatterns) {
    let match;
    while ((match = pattern.exec(propsSection)) !== null) {
      const start = match.index;
      const end = start + match[0].length;

      // Verifica se já foi capturado
      const isOverlapping = usedRanges.some(
        (range) =>
          (start >= range.start && start < range.end) ||
          (end > range.start && end <= range.end) ||
          (start < range.start && end > range.end)
      );

      if (!isOverlapping) {
        const propText = match[0].trim();
        if (propText) {
          props.push({
            text: propText,
            length: propText.length,
            startIndex: start,
            endIndex: end,
          });
          usedRanges.push({ start, end });
        }
      }
    }
    // Reset regex lastIndex
    pattern.lastIndex = 0;
  }

  // Remove duplicatas e ordena por posição original
  return props
    .filter(
      (prop, index, arr) => arr.findIndex((p) => p.text === prop.text) === index
    )
    .sort((a, b) => a.startIndex - b.startIndex);
}

/**
 * Função para ordenar propriedades de objetos JavaScript/TypeScript standalone
 */
function sortStandaloneObjectProperties(text: string): string {
  // Regex para encontrar objetos: { ... }
  const objectRegex = /\{\s*([^{}]*(?:\{[^}]*\}[^{}]*)*)\s*\}/g;

  return text.replace(objectRegex, (match, objectContent) => {
    // Verifica se é um objeto com propriedades (não um bloco de código)
    if (!isObjectLiteral(objectContent)) {
      return match;
    }

    const sortedContent = sortObjectContentStandalone(objectContent);
    return `{${sortedContent}}`;
  });
}

/**
 * Verifica se o conteúdo representa um object literal
 */
function isObjectLiteral(content: string): boolean {
  const trimmed = content.trim();
  if (!trimmed) return false;

  // Verifica se contém pelo menos uma propriedade (key: value ou key,)
  const propertyPattern = /(\w+):\s*[^,}]+|\w+(?=\s*[,}])|\.\.\.[\w.]+/;
  return propertyPattern.test(trimmed);
}

/**
 * Ordena conteúdo de objeto standalone
 */
function sortObjectContentStandalone(objectContent: string): string {
  const properties = parseStandaloneObjectProperties(objectContent);

  if (properties.length <= 1) {
    return objectContent;
  }

  // Separa spreads de propriedades normais
  const spreads = properties.filter((p) => p.isSpread);
  const normalProps = properties.filter((p) => !p.isSpread);

  // Ordena propriedades normais por tamanho
  const sortedNormalProps = [...normalProps].sort(
    (a, b) => a.length - b.length
  );

  // Coloca propriedades ordenadas primeiro, depois spreads (rest elements) no final
  const allSorted = [...sortedNormalProps, ...spreads];

  // Reconstrói com formatação adequada
  return formatStandaloneObjectProperties(allSorted, objectContent);
}

/**
 * Parse de propriedades de objeto standalone
 */
function parseStandaloneObjectProperties(content: string): ObjectProperty[] {
  const properties: ObjectProperty[] = [];

  // Divide por vírgulas, mas cuidando com objetos/arrays aninhados
  const propertyStrings = splitObjectProperties(content);

  for (const propString of propertyStrings) {
    const trimmed = propString.trim();
    if (!trimmed) continue;

    const isSpread = trimmed.startsWith("...");
    properties.push({
      text: trimmed,
      length: trimmed.length,
      isSpread,
    });
  }

  return properties;
}

/**
 * Divide propriedades de objeto respeitando aninhamento
 */
function splitObjectProperties(content: string): string[] {
  const properties: string[] = [];
  let current = "";
  let depth = 0;
  let inString = false;
  let stringChar = "";

  for (let i = 0; i < content.length; i++) {
    const char = content[i];
    const prevChar = i > 0 ? content[i - 1] : "";

    // Controle de strings
    if ((char === '"' || char === "'") && prevChar !== "\\") {
      if (!inString) {
        inString = true;
        stringChar = char;
      } else if (char === stringChar) {
        inString = false;
        stringChar = "";
      }
    }

    if (!inString) {
      // Controle de profundidade
      if (char === "{" || char === "[" || char === "(") {
        depth++;
      } else if (char === "}" || char === "]" || char === ")") {
        depth--;
      }

      // Divisão por vírgula apenas no nível superior
      if (char === "," && depth === 0) {
        properties.push(current);
        current = "";
        continue;
      }
    }

    current += char;
  }

  // Adiciona a última propriedade
  if (current.trim()) {
    properties.push(current);
  }

  return properties;
}

/**
 * Formata propriedades do objeto standalone mantendo estrutura original
 */
function formatStandaloneObjectProperties(
  properties: ObjectProperty[],
  originalContent: string
): string {
  // Se o conteúdo original tem quebras de linha, mantém formatação multilinha
  const hasLineBreaks = originalContent.includes("\n");

  if (hasLineBreaks) {
    const indentMatch = /\n(\s+)/.exec(originalContent);
    const baseIndent = indentMatch ? indentMatch[1] : "  ";

    const formattedProps = properties
      .map((p) => `${baseIndent}${p.text}`)
      .join(",\n");

    // Detecta se a última linha tem vírgula
    const lastComma = originalContent.trim().endsWith(",") ? "," : "";
    return `\n${formattedProps}${lastComma}\n${baseIndent.slice(2)}`;
  } else {
    // Formato inline
    const lastComma = originalContent.trim().endsWith(",") ? "," : "";
    return ` ${properties.map((p) => p.text).join(", ")}${lastComma} `;
  }
}

/**
 * Função para ordenar props em hooks customizados
 */
function sortCustomHookProps(text: string): string {
  // Regex melhorada para encontrar destructuring de hooks
  const hookDestructureRegex = /const\s*\{\s*([^}]+)\s*\}\s*=\s*use\w+\s*\(/g;

  return text.replace(hookDestructureRegex, (match, propsString: string) => {
    // Divide as props por vírgula e limpa espaços
    const allProps = propsString
      .split(",")
      .map((prop: string) => prop.trim())
      .filter((prop: string) => prop.length > 0);

    if (allProps.length <= 1) {
      return match;
    }

    // Separa rest elements (...spread) de propriedades normais
    const restElements = allProps.filter((prop: string) =>
      prop.startsWith("...")
    );
    const normalProps = allProps.filter(
      (prop: string) => !prop.startsWith("...")
    );

    // Ordena propriedades normais por tamanho
    normalProps.sort((a: string, b: string) => a.length - b.length);

    // Coloca propriedades normais primeiro, rest elements no final
    const sortedProps = [...normalProps, ...restElements];

    // Reconstrói o destructuring com formatação melhor
    const sortedPropsString = sortedProps.join(", ");
    const indentMatch = /^\s*/.exec(match);
    const indentation = indentMatch?.[0] || "";

    return match.replace(
      propsString,
      `\n${indentation}  ${sortedPropsString}\n${indentation}`
    );
  });
}

/**
 * Ativa a extensão
 */
export function activate(context: vscode.ExtensionContext): void {
  console.log('Extensão "React Props Sorter" está ativa!');

  // Comando para ordenar props JSX
  const sortJSXPropsCommand = vscode.commands.registerCommand(
    "react-props-sorter.sortJSXProps",
    () => {
      const editor = vscode.window.activeTextEditor;

      if (!editor) {
        vscode.window.showInformationMessage("Nenhum editor ativo encontrado!");
        return;
      }

      const document = editor.document;
      const selection = editor.selection;

      // Se há seleção, aplica apenas na seleção, senão no documento inteiro
      const range = selection.isEmpty
        ? new vscode.Range(
            0,
            0,
            document.lineCount - 1,
            document.lineAt(document.lineCount - 1).text.length
          )
        : selection;

      const text = document.getText(range);

      try {
        const sortedText = sortJSXPropsByLength(text);

        editor.edit((editBuilder) => {
          editBuilder.replace(range, sortedText);
        });

        vscode.window.showInformationMessage(
          "Props JSX ordenadas por tamanho!"
        );
      } catch (error) {
        vscode.window.showErrorMessage(`Erro ao ordenar props JSX: ${error}`);
      }
    }
  );

  // Comando para ordenar props de hooks customizados
  const sortHookPropsCommand = vscode.commands.registerCommand(
    "react-props-sorter.sortHookProps",
    () => {
      const editor = vscode.window.activeTextEditor;

      if (!editor) {
        vscode.window.showInformationMessage("Nenhum editor ativo encontrado!");
        return;
      }

      const document = editor.document;
      const selection = editor.selection;

      const range = selection.isEmpty
        ? new vscode.Range(
            0,
            0,
            document.lineCount - 1,
            document.lineAt(document.lineCount - 1).text.length
          )
        : selection;

      const text = document.getText(range);

      try {
        const sortedText = sortCustomHookProps(text);

        editor.edit((editBuilder) => {
          editBuilder.replace(range, sortedText);
        });

        vscode.window.showInformationMessage(
          "Props de hooks ordenadas por tamanho!"
        );
      } catch (error) {
        vscode.window.showErrorMessage(
          `Erro ao ordenar props de hooks: ${error}`
        );
      }
    }
  );

  // Comando para ordenar ambos
  const sortAllPropsCommand = vscode.commands.registerCommand(
    "react-props-sorter.sortAllProps",
    () => {
      const editor = vscode.window.activeTextEditor;

      if (!editor) {
        vscode.window.showInformationMessage("Nenhum editor ativo encontrado!");
        return;
      }

      const document = editor.document;
      const selection = editor.selection;

      const range = selection.isEmpty
        ? new vscode.Range(
            0,
            0,
            document.lineCount - 1,
            document.lineAt(document.lineCount - 1).text.length
          )
        : selection;

      const text = document.getText(range);

      try {
        let sortedText = sortJSXPropsByLength(text);
        sortedText = sortCustomHookProps(sortedText);

        editor.edit((editBuilder) => {
          editBuilder.replace(range, sortedText);
        });

        vscode.window.showInformationMessage(
          "Todas as props ordenadas por tamanho!"
        );
      } catch (error) {
        vscode.window.showErrorMessage(`Erro ao ordenar props: ${error}`);
      }
    }
  );

  // Comando para ordenar objetos standalone
  const sortObjectPropsCommand = vscode.commands.registerCommand(
    "react-props-sorter.sortObjectProps",
    () => {
      const editor = vscode.window.activeTextEditor;

      if (!editor) {
        vscode.window.showInformationMessage("Nenhum editor ativo encontrado!");
        return;
      }

      const document = editor.document;
      const selection = editor.selection;

      // Para objetos, preferimos trabalhar com seleção
      const range = selection.isEmpty
        ? new vscode.Range(
            0,
            0,
            document.lineCount - 1,
            document.lineAt(document.lineCount - 1).text.length
          )
        : selection;

      const text = document.getText(range);

      try {
        const sortedText = sortStandaloneObjectProperties(text);

        editor.edit((editBuilder) => {
          editBuilder.replace(range, sortedText);
        });

        vscode.window.showInformationMessage(
          "Propriedades do objeto ordenadas por tamanho!"
        );
      } catch (error) {
        vscode.window.showErrorMessage(`Erro ao ordenar objeto: ${error}`);
      }
    }
  );

  context.subscriptions.push(sortJSXPropsCommand);
  context.subscriptions.push(sortHookPropsCommand);
  context.subscriptions.push(sortAllPropsCommand);
  context.subscriptions.push(sortObjectPropsCommand);
}

// Esta função é chamada quando a extensão é desativada
export function deactivate(): void {
  // Cleanup se necessário
}
