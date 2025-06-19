import React, { useRef, useState } from 'react';
import TextBox from 'devextreme-react/text-box';
import DateBox from 'devextreme-react/date-box';
import CheckBox from 'devextreme-react/check-box';
import ValidationGroup from 'devextreme-react/validation-group';
import Button from 'devextreme-react/button';
import ValidationSummary from 'devextreme-react/validation-summary';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
    Validator,
    RequiredRule,
    CompareRule,
    EmailRule,
    PatternRule,
    StringLengthRule,
    RangeRule
} from 'devextreme-react/validator';
import { IUserRegistration } from '../../../../models';
import { _t } from '../../../../localization';
import LogoMynr from '../../../../assets/mynr_logo.png';
import styles from './registerForm.module.scss';
import { ValueChangedEvent as TextBoxValueChangedEvent } from 'devextreme/ui/text_box';
import { ValueChangedEvent as DateBoxValueChangedEvent } from 'devextreme/ui/date_box';
import { ValueChangedEvent as CheckBoxValueChangedEvent } from 'devextreme/ui/check_box';

interface RootState {
    authentication: {
        loginErrors: string[];
        registrationSuccess: boolean;
    };
    locale: {
        locale: string;
    };
}

interface RegisterFormProps {
    onRegisterClick: (registration: IUserRegistration) => Promise<void>;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onRegisterClick }) => {
    const [formData, setFormData] = useState({
        login: '',
        password: '',
        firstname: '',
        lastname: '',
        dateOfBirth: new Date(),
        agree: false
    });

    const validationGroupRef = useRef<any>(null);
    const navigate = useNavigate();
    const { loginErrors, registrationSuccess } = useSelector((state: RootState) => state.authentication);
    const { locale } = useSelector((state: RootState) => state.locale);

    const now = new Date();
    const namePattern = /^[^0-9]+$/;
    const datePattern = locale === 'de' ? 'dd.mm.yyyy' : 'mm/dd/yyyy';
    const maxDate = new Date(now.setFullYear(now.getFullYear() - 18));

    const handleTextChange = (field: keyof typeof formData) => (e: TextBoxValueChangedEvent) => {
        if (e.value !== undefined) {
            setFormData(prev => ({ ...prev, [field]: e.value }));
        }
    };

    const handleDateChange = (e: DateBoxValueChangedEvent) => {
        if (e.value !== undefined) {
            setFormData(prev => ({ ...prev, dateOfBirth: e.value }));
        }
    };

    const handleCheckboxChange = (e: CheckBoxValueChangedEvent) => {
        if (e.value !== undefined) {
            setFormData(prev => ({ ...prev, agree: e.value }));
        }
    };

    const handleRegister = async () => {
        if (!validationGroupRef.current?.instance.validate().isValid) {
            return;
        }

        const { login, password, firstname, lastname, dateOfBirth } = formData;
        const registration: IUserRegistration = {
            email: login,
            password,
            name: firstname,
            lastName: lastname,
            birthday: dateOfBirth.toISOString()
        };

        await onRegisterClick(registration);

        if (registrationSuccess) {
            navigate('/login');
        }
    };

    const handleBackToLogin = () => {
        navigate('/login');
    };

    return (
        <div className={styles['register-container']}>
            <ValidationGroup ref={validationGroupRef}>
                <div className={styles['register-header']}>
                    <img className={styles['mynr-logo']} src={LogoMynr} alt="Logo Mynr" />
                    <div>{_t('register_intro')}</div>
                </div>

                <div className="dx-field">
                    <TextBox
                        value={formData.login}
                        onValueChanged={handleTextChange('login')}
                        placeholder={_t('email')}
                        width="100%"
                    >
                        <Validator>
                            <RequiredRule message={_t('field_required', _t('email'))} />
                            <EmailRule message={_t('field_invalid', _t('email'))} />
                        </Validator>
                    </TextBox>
                </div>

                <div className="dx-field">
                    <TextBox
                        mode="password"
                        value={formData.password}
                        onValueChanged={handleTextChange('password')}
                        placeholder={_t('password')}
                        width="100%"
                    >
                        <Validator>
                            <RequiredRule message={_t('field_required', _t('password'))} />
                        </Validator>
                    </TextBox>
                </div>

                <div className="dx-field">
                    <TextBox
                        mode="password"
                        placeholder={_t('confirm_password')}
                        width="100%"
                    >
                        <Validator>
                            <RequiredRule message={_t('field_required', _t('confirm_password'))} />
                            <CompareRule 
                                message={_t('field_match_failed', [_t('password'), _t('confirm_password')])} 
                                comparisonTarget={() => formData.password} 
                            />
                        </Validator>
                    </TextBox>
                </div>

                <div className="dx-field">
                    <TextBox
                        placeholder={_t('firstname')}
                        width="100%"
                        value={formData.firstname}
                        onValueChanged={handleTextChange('firstname')}
                    >
                        <Validator>
                            <RequiredRule message={_t('field_required', _t('firstname'))} />
                            <PatternRule message={_t('field_no_digits', _t('firstname'))} pattern={namePattern} />
                            <StringLengthRule message={_t('field_minlength', [_t('firstname'), '2'])} min={2} />
                        </Validator>
                    </TextBox>
                </div>

                <div className="dx-field">
                    <TextBox
                        placeholder={_t('lastname')}
                        width="100%"
                        value={formData.lastname}
                        onValueChanged={handleTextChange('lastname')}
                    >
                        <Validator>
                            <RequiredRule message={_t('field_required', _t('lastname'))} />
                            <PatternRule message={_t('field_no_digits', _t('lastname'))} pattern={namePattern} />
                            <StringLengthRule message={_t('field_minlength', [_t('lastname'), '2'])} min={2} />
                        </Validator>
                    </TextBox>
                </div>

                <div className="dx-field">
                    <DateBox
                        placeholder={_t('birthdate')}
                        invalidDateMessage={_t('field_format', [_t('birthdate'), datePattern])}
                        type="date"
                        defaultValue={now}
                        value={formData.dateOfBirth}
                        onValueChanged={handleDateChange}
                    >
                        <Validator>
                            <RequiredRule message={_t('field_required', _t('birthdate'))} />
                            <RangeRule message={_t('adult_age')} max={maxDate} />
                        </Validator>
                    </DateBox>
                </div>

                <div className="dx-field">
                    <CheckBox
                        id="check"
                        defaultValue={false}
                        value={formData.agree}
                        onValueChanged={handleCheckboxChange}
                        text={_t('agree_terms')}
                    >
                        <Validator>
                            <CompareRule message={_t('agree_terms_required')} comparisonTarget={() => true} />
                        </Validator>
                    </CheckBox>
                </div>

                <div className="dx-field">
                    <ValidationSummary items={loginErrors} />
                </div>

                <div className="dx-field">
                    <Button
                        type="default"
                        text={_t('register')}
                        onClick={handleRegister}
                        width="100%"
                    />
                </div>

                <div className="dx-field">
                    <Button
                        type="success"
                        text={_t('back_to', _t('login'))}
                        onClick={handleBackToLogin}
                        width="100%"
                    />
                </div>
            </ValidationGroup>
        </div>
    );
};

export { RegisterForm };