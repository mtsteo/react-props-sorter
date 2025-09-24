import React from "react";

// Exemplo de componente React para testar a extensão
function ExampleComponent() {
  // Exemplo de hook com rest element
  const { userName, isLoggedIn, theme, notifications, ...form } = useAuth();

  // Outro exemplo com rest element
  const { updateNumberField, handleGetPostalCode, ...address } = useCustomForm(
    hookForm,
    t,
    { state }
  );

  return (
    <div>
      <Button
        disabled={false}
        onClick={() => handleClick()}
        className="btn-primary"
        id="submit-button"
        type="submit"
        variant="contained"
        size="large"
      />

      <Input
        placeholder="Digite seu nome"
        value={userName}
        onChange={handleChange}
        required
        type="text"
        maxLength={50}
        autoComplete="name"
      />

      <Card
        elevation={2}
        {...cardProps}
        title="Meu Card"
        expanded={true}
        onToggle={toggleCard}
      />

      {/* Exemplo mais complexo com objetos - Caso do usuário */}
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
    </div>
  );
}

export default ExampleComponent;

// Exemplo adicional para testar ordenação de objetos standalone
function useCustomForm() {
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
  };
}

// Outro exemplo de objeto para testar
const config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3,
  enableLogging: true,
  debugMode: false,
  ...defaultSettings,
};
