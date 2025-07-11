import React from 'react';
import styles from './accountSettingsPopup.module.scss';
import { MynrButton } from '../../../../../../../templates/mynrButton/mynrButton';
import UserIcon from './../../../../../../../../assets/sideMenu/User-20.svg';
import ArrowIcon from './../../../../../../../../assets/sideMenu/Arrow_right-20.svg';
import LanguageIcon from './../../../../../../../../assets/sideMenu/GlobeHemisphereEast-24.svg';
import SignOutIcon from './../../../../../../../../assets/sideMenu/SignOut 2-24.svg';
import { ThemeContext } from '../../../../../../../../providers/ThemeProvider';
import { useDispatch, useSelector } from 'react-redux';
import { IUser } from '../../../../../../../../models';
import { RootState } from '../../../../../../../../redux/reducers';
import { useLocalStorage } from '../../../../../../../../hooks/useLocalStorage';
import { useNavigate } from 'react-router-dom';
import { userActions } from '../../../../../../../../redux/actions';
import { ChangeUserIconPopup } from './components/changeUserIconPopup/changeUserIconPopup';
import { ReactSVG } from 'react-svg';

interface IAccountSettingsPopupProps {
}

export const AccountSettingsPopup: React.FC<IAccountSettingsPopupProps> = () => {
    const [theme, set_theme] = React.useContext(ThemeContext);
    const navigate = useNavigate();
    const [usersSettings] = useLocalStorage("users-settings", '[]');
    // REDUX
    const dispatch = useDispatch();
    const user: IUser = useSelector((state: RootState) => state.authentication.user);
    const logout = () => {
        dispatch(userActions.logout());
    }
    // STATE
    const [userSettings, setUserSettings] = React.useState<any>(null);
    const [isChangeUserIconPopupVisible, setIsChangeUserIconPopupVisible] = React.useState<boolean>(false);

    const onChangeThemeClick = (e: any) => {
        e.stopPropagation();
        console.log(userSettings)
        if (theme === "gray") {
            set_theme('dark')
        } else {
            set_theme('gray')
        }
    };

    const onLogoutClick = (e: any) => {
        navigate('/logout');
        logout();
    };

    React.useEffect(() => {
        const parse_users_settings: any = JSON.parse(usersSettings);
        console.log(parse_users_settings)
        if (parse_users_settings.length !== 0) {
            parse_users_settings.forEach((user_one: any) => {
                if (user_one.id === user.id) {
                    setUserSettings(user_one);
                }
            });
        }
    }, []);

    return (
        <div className={styles['account-settings-popup']}>
            <div className={`${styles['row']} ${styles['row-one']}`}>
                <div className={styles['title']}>Profile</div>
                <div className={styles['content']}>
                    <div className={styles['before-part']}>
                        <div className={styles['user-icon']}>
                            <ReactSVG src={UserIcon}/>
                            {userSettings !== null ?
                                <img
                                    style={{objectFit: userSettings.object_fit_type, left: `${userSettings.left}px`, top: `${userSettings.top}px`}}
                                    src={userSettings.url} width={userSettings.size} height={userSettings.size}
                                ></img>
                                :
                                <></>
                            }
                        </div>
                        <div className={styles['info-container']}>
                            <div className={styles['user-name']}>{user.firstname + ' ' + user.lastname}</div>
                            <div className={styles['user-team']}>{'MYNR Product Mining GmbH ( test )'}</div>
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        <MynrButton
                            onClick={(e: any) => {setIsChangeUserIconPopupVisible(true)}}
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
                    <div className={styles['user-login']}>{user.email}</div>
                    <div className={styles['user-number']}>{'(123) 456-789 ( test )'}</div>
                </div>
            </div>
            <div className={`${styles['row']} ${styles['row-three']}`}>
                <div className={styles['title']}>Security</div>
                <div className={styles['info-container']}>
                    <div className={styles['before-part']}>
                        <div className={styles['text']}>Change password</div>
                    </div>
                    <div className={styles['after-part']}>
                        <ReactSVG src={ArrowIcon}/>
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
                                <ReactSVG src={LanguageIcon}/>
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
                <button className={styles['log-out-button']}
                    onClick={onLogoutClick}
                >
                    <div className={styles['text']}>Log out</div>
                    <div className={styles['icon-container']}>
                        <ReactSVG src={SignOutIcon}/>
                    </div>
                </button>
            </div>
            <ChangeUserIconPopup
                isChangeUserIconPopupVisible={isChangeUserIconPopupVisible}
                setIsChangeUserIconPopupVisible={setIsChangeUserIconPopupVisible}
                setUserSettings={setUserSettings}
            />
        </div>
    );
};