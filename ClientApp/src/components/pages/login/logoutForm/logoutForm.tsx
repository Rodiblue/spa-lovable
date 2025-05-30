import React from 'react';
import Button from 'devextreme-react/button';
import { useNavigate } from 'react-router-dom';
import { _t } from '../../../../localization';
import styles from './logoutForm.module.scss';

const LogoutForm: React.FC = () => {
    const navigate = useNavigate();

    const handleGotoLoginClick = () => {
        navigate('/login');
    };

    return (
        <div className={styles['logout-container']}>
            <div className={styles['logout-header']}>
                {/* <Logo className={styles['title']} /> */}
                <div>{_t('signed_out')}</div>
            </div>

            <Button
                type="default"
                text={_t('goto_login')}
                onClick={handleGotoLoginClick}
            />
        </div>
    );
};

export { LogoutForm };