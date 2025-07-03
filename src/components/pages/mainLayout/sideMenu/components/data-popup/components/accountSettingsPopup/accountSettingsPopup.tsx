import React from 'react';
import styles from './accountSettingsPopup.module.scss';
import { MynrButton } from '../../../../../../../templates/mynrButton/mynrButton';
import UserIcon from './../../../../../../../../assets/sideMenu/User-20.svg';
import ArrowIcon from './../../../../../../../../assets/sideMenu/Arrow_right-20.svg';
import LanguageIcon from './../../../../../../../../assets/sideMenu/GlobeHemisphereEast-24.svg';
import SignOutIcon from './../../../../../../../../assets/sideMenu/SignOut 2-24.svg';
import { ThemeContext } from '../../../../../../../../providers/ThemeProvider';

interface IAccountSettingsPopupProps {
}

export const AccountSettingsPopup: React.FC<IAccountSettingsPopupProps> = () => {
    const [theme, set_theme] = React.useContext(ThemeContext);

    const onChangeThemeClick = (e: any) => {
        e.stopPropagation();
        if (theme === "gray") {
            set_theme('dark')
        } else {
            set_theme('gray')
        }
    };

    return (
        <div className={styles['account-settings-popup']}>
            <div className={`${styles['row']} ${styles['row-one']}`}>
                <div className={styles['title']}>Profile</div>
                <div className={styles['content']}>
                    <div className={styles['before-part']}>
                        <div className={styles['user-icon']}>
                            <UserIcon/>
                        </div>
                        <div className={styles['info-container']}>
                            <div className={styles['user-name']}>Mynr team</div>
                            <div className={styles['user-team']}>MYNR Product Mining GmbH</div>
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        <MynrButton
                            onClick={(e: any) => {}}
                            buttonStyle='secondary'
                            buttonColor='primary-color'
                            buttonSize='small'
                            text='Edit profile'
                        />
                    </div>
                </div>
            </div>
            <div className={`${styles['row']} ${styles['row-two']}`}>
                <div className={styles['title']}>Contact</div>
                <div className={styles['info-container']}>
                    <div className={styles['user-login']}>{'solutions@mynr.io'}</div>
                    <div className={styles['user-number']}>{'(123) 456-789'}</div>
                </div>
            </div>
            <div className={`${styles['row']} ${styles['row-three']}`}>
                <div className={styles['title']}>Security</div>
                <div className={styles['info-container']}>
                    <div className={styles['before-part']}>
                        <div className={styles['text']}>Change password</div>
                    </div>
                    <div className={styles['after-part']}>
                        <ArrowIcon/>
                    </div>
                </div>
            </div>
            <div className={`${styles['row']} ${styles['row-four']}`}>
                <div className={styles['title']}>Appearence & Language</div>
                <div className={styles['info-container']}>
                    <div className={styles['info-row']}>
                        <div className={styles['before-part']}>
                            <div className={styles['text']}>Dark mode</div>
                        </div>
                        <div className={styles['after-part']}>
                            <div className={theme === 'gray' ? styles['theme-switcher'] : `${styles['theme-switcher']} ${styles['dark-theme']}`}
                                onClick={onChangeThemeClick}
                            >
                                <div className={styles['dark-circle']}>
                                    {/* <div className={styles['white-circle']}></div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles['info-row']}>
                        <div className={styles['before-part']}>
                            <div className={styles['icon-container']}>
                                <LanguageIcon/>
                            </div>
                            <div className={styles['text']}>Language</div>
                        </div>
                        <div className={styles['after-part']}>
                            <div className={styles['text']}>English</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`${styles['row']} ${styles['row-five']}`}>
                <button className={styles['log-out-button']}>
                    <div className={styles['text']}>Log out</div>
                    <div className={styles['icon-container']}>
                        <SignOutIcon/>
                    </div>
                </button>
            </div>
        </div>
    );
};