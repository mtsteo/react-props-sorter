"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
// Exemplo de componente React para testar a extensão
function ExampleComponent() {
    const { userName, isLoggedIn, theme, notifications } = useAuth();
    return (<div>
      <Button disabled={false} onClick={() => handleClick()} className="btn-primary" id="submit-button" type="submit" variant="contained" size="large"/>
      
      <Input placeholder="Digite seu nome" value={userName} onChange={handleChange} required type="text" maxLength={50} autoComplete="name"/>
      
      <Card elevation={2} {...cardProps} title="Meu Card" expanded={true} onToggle={toggleCard}/>

      {/* Exemplo mais complexo com objetos - Caso do usuário */}
      <ReviewInfoView data={{
            ...data,
            ...address,
            ...form,
            shouldRenderAddressSection: getShouldRenderAddressSection(),
            cepValue,
        }} form={{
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
        }} hookForm={hookForm} translate={t} isAdditionalPersonalFieldsEnabled={isAdditionalPersonalFieldsEnabled} shouldDisableCityAndState={shouldDisableCityAndState}/>
    </div>);
}
exports.default = ExampleComponent;
//# sourceMappingURL=test-example.js.map