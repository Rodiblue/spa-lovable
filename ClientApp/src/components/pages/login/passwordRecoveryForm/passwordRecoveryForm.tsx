import React, { useRef, useState } from 'react';
import TextBox from 'devextreme-react/text-box';
import ValidationGroup from 'devextreme-react/validation-group';
import Validator, { RequiredRule } from 'devextreme-react/validator';
import Button from 'devextreme-react/button';
import ValidationSummary from 'devextreme-react/validation-summary';
import { Popup } from 'devextreme-react/popup';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { _t } from '../../../../localization';
import LogoMynr from '../../../../assets/mynr_logo.png';
import styles from './passwordRecoveryForm.module.scss';

interface RootState {
    authentication: {
        loginErrors: string[];
    };
}

const PasswordRecoveryForm: React.FC = () => {
    const [login, setLogin] = useState('');
    const [popupVisible, setPopupVisible] = useState(false);
    const validationGroupRef = useRef<any>(null);
    const navigate = useNavigate();
    const { loginErrors } = useSelector((state: RootState) => state.authentication);

    const handleLoginChange = (e: { value?: string }) => {
        if (e.value !== undefined) {
            setLogin(e.value);
        }
    };

    const handleResetPassword = () => {
        if (!validationGroupRef.current?.instance.validate().isValid) {
            return;
        }

        setPopupVisible(true);
        // TODO: Implement password reset logic
    };

    const handleBackToLogin = () => {
        navigate('/login');
    };

    return (
        <div className={styles['recovery-container']}>
            <ValidationGroup ref={validationGroupRef}>
                <div className={styles['recovery-header']}>
                    <img className={styles['mynr-logo']} src={LogoMynr} alt="Logo Mynr" />
                    <div>{_t('password_recovery_intro')}</div>
                </div>

                <div className="dx-field">
                    <TextBox
                        value={login}
                        onValueChanged={handleLoginChange}
                        placeholder={_t('login')}
                        width="100%"
                    >
                        <Validator>
                            <RequiredRule message={_t('field_required', _t('login'))} />
                        </Validator>
                    </TextBox>
                </div>

                <div className="dx-field">
                    <ValidationSummary items={loginErrors} />
                </div>

                <div className="dx-field">
                    <Button
                        type="default"
                        text={_t('reset_password')}
                        onClick={handleResetPassword}
                        width="100%"
                    />

                    <Popup
                        visible={popupVisible}
                        dragEnabled={false}
                        hideOnOutsideClick={true}
                        showTitle={false}
                        onHiding={() => setPopupVisible(false)}
                        width={300}
                        height={250}
                        shading={true}
                    >
                        <div className={styles['popup-text']}>
                            <p>Not implemented yet!</p>
                        </div>
                    </Popup>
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

export { PasswordRecoveryForm };