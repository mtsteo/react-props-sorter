# react-# React Props Sorter

Uma extensão do VS Code que organiza automaticamente as props de componentes React e hooks customizados por tamanho, melhorando a legibilidade e padronização do código.

## 🚀 Funcionalidades

- **Ordenação de Props JSX**: Ordena props de componentes React por tamanho (menor para maior)
- **Ordenação de Props de Hooks**: Ordena destructuring de hooks customizados por tamanho
- **Ordenação de Objetos Standalone**: Ordena propriedades de objetos JavaScript/TypeScript independentes
- **Suporte a Rest Elements**: Rest elements (`...spread`) são automaticamente colocados no final (seguindo regras do JS/TS)
- **Suporte Completo**: Funciona com JavaScript, TypeScript, JSX e TSX
- **Preservação de Formatação**: Mantém a formatação original do código

## 📋 Tipos de Props Suportados

- Props com valores entre chaves: `prop={value}`
- Props com strings: `prop="value"` ou `prop='value'`
- Props booleanas: `disabled`
- Props spread: `{...props}`
- **Props com objetos**: `data={{key: value, ...spread}}`
- Props de hooks: `const { a, b, c } = useCustomHook()`
- **Objetos standalone**: `{ key: value, ...spread }`

## 🎯 Comandos Disponíveis

| Comando                            | Atalho             | Descrição                                 |
| ---------------------------------- | ------------------ | ----------------------------------------- |
| `Sort JSX Props by Length`         | `Ctrl+Shift+Alt+J` | Ordena apenas props JSX                   |
| `Sort Hook Props by Length`        | `Ctrl+Shift+Alt+H` | Ordena apenas props de hooks              |
| `Sort Object Properties by Length` | `Ctrl+Shift+Alt+O` | Ordena propriedades de objetos standalone |
| `Sort All Props by Length`         | `Ctrl+Shift+Alt+A` | Ordena JSX, hooks e objetos               |

## 📖 Como Usar

### 1. Ordenar Props JSX

**Antes:**

```jsx
<Button
  disabled={false}
  onClick={() => handleClick()}
  className="btn-primary"
  id="submit-button"
  type="submit"
  variant="contained"
  size="large"
/>
```

**Depois:**

```jsx
<Button
  type="submit"
  size="large"
  disabled={false}
  variant="contained"
  id="submit-button"
  className="btn-primary"
  onClick={() => handleClick()}
/>
```

### 3. Ordenar Props com Objetos Complexos

**Antes:**

```jsx
<ReviewInfoView
  data={{
    ...data,
    ...address,
    ...form,
    shouldRenderAddressSection: getShouldRenderAddressSection(),
    cepValue,
  }}
  form={{
    openModal,
    fetchUserData,
    updateSocialNameField,
    handleSubmitForm,
    updateEmailField,
    updateNameField,
    handleInputReadOnly,
    updatePhoneField,
    handleGetPostalCode,
    postalCodeFieldRegisteredHandlers,
    updateNumberField,
    updatePostalCodeField,
    handleRedirectChangeEmail,
    handleSocialNameBlur,
    handleNameBlur,
    handleUpdateMaritalStatus,
    getSelectedMaritalStatusId,
    updateMonthlyIncomeField,
  }}
  hookForm={hookForm}
  translate={t}
  isAdditionalPersonalFieldsEnabled={isAdditionalPersonalFieldsEnabled}
  shouldDisableCityAndState={shouldDisableCityAndState}
/>
```

**Depois:**

```jsx
<ReviewInfoView
  hookForm={hookForm}
  translate={t}
  data={{
    cepValue,
    shouldRenderAddressSection: getShouldRenderAddressSection(),
    ...data, // Rest elements no final
    ...address,
    ...form,
  }}
  form={{
    openModal,
    handleNameBlur,
    updateNameField,
    fetchUserData,
    updateEmailField,
    updatePhoneField,
    handleSubmitForm,
    updateNumberField,
    handleSocialNameBlur,
    handleInputReadOnly,
    handleGetPostalCode,
    updateSocialNameField,
    updatePostalCodeField,
    handleRedirectChangeEmail,
    handleUpdateMaritalStatus,
    getSelectedMaritalStatusId,
    updateMonthlyIncomeField,
    postalCodeFieldRegisteredHandlers,
  }}
  shouldDisableCityAndState={shouldDisableCityAndState}
  isAdditionalPersonalFieldsEnabled={isAdditionalPersonalFieldsEnabled}
/>
```

### 4. Ordenar Objetos Standalone

**Antes:**

```javascript
return {
  isStreetNumberDisabled,
  isFetchingPostalCode,
  handleGetPostalCode,
  handleInputReadOnly,
  isEditingPostalCode,
  updatePostalCodeField,
  postalCodeFieldRegisteredHandlers,
  updateNumberField,
  handleEnableInput,
  ...defaultConfig,
};
```

**Depois:**

```javascript
return {
  handleGetPostalCode,
  updateNumberField,
  handleInputReadOnly,
  handleEnableInput,
  isFetchingPostalCode,
  isEditingPostalCode,
  updatePostalCodeField,
  isStreetNumberDisabled,
  postalCodeFieldRegisteredHandlers,
  ...defaultConfig, // Rest elements no final
};
```

### 2. Ordenar Props de Hooks

**Antes:**

```javascript
const { userName, isLoggedIn, theme, notifications, ...form } = useAuth();
```

**Depois:**

```javascript
const {
  theme,
  userName,
  isLoggedIn,
  notifications,
  ...form // Rest element sempre no final
} = useAuth();
```

## 🛠️ Instalação

1. Abra o VS Code
2. Vá para a aba Extensions (`Ctrl+Shift+X`)
3. Procure por "React Props Sorter"
4. Clique em "Install"

## 🎮 Uso

### Via Comando

1. Abra a paleta de comandos (`Ctrl+Shift+P`)
2. Digite "React Props Sorter"
3. Selecione o comando desejado

### Via Atalho

- `Ctrl+Shift+Alt+J`: Ordenar props JSX
- `Ctrl+Shift+Alt+H`: Ordenar props de hooks
- `Ctrl+Shift+Alt+O`: Ordenar objetos standalone
- `Ctrl+Shift+Alt+A`: Ordenar todas as props e objetos

### Via Menu Contextual

1. Clique com o botão direito no editor
2. Selecione uma das opções do "React Props Sorter"

## 🔧 Gerar o arquivo .VSIX

```bash
# Isso vai gerar o arquivo que poder ser usado para instalar diretamente no VS code
vsce package
```

## 🔧 Desenvolvimento

```bash
# Instalar dependências
npm install

# Compilar
npm run compile

# Modo watch para desenvolvimento
npm run watch

# Executar testes
npm test
```

## 📝 Changelog

### 1.0.0

- Versão inicial
- Suporte para ordenação de props JSX
- Suporte para ordenação de props de hooks
- Atalhos de teclado personalizados
- Menu contextual integrado

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a MIT License.

## 🐛 Problemas Conhecidos

- Props multilinhas complexas podem não ser ordenadas corretamente em alguns casos
- Props com comentários inline podem ser afetadas

## 💡 Roadmap

- [ ] Suporte para ordenação alfabética
- [ ] Configurações personalizáveis
- [ ] Suporte para props TypeScript com tipos complexos
- [ ] Integração com ESLint/Prettier
