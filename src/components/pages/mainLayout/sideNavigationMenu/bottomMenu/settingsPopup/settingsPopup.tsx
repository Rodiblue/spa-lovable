import React from 'react';
import styles from './settingsPopup.module.scss';

interface ISettingsPopupProps {
    settings_popup_visible: boolean;
    set_settings_popup_visible: Function;
}

export const SettingsPopup: React.FC<ISettingsPopupProps> = (props) => {

    const onSettingsClick = (e: any) => {
        e.stopPropagation();
    };

    const changeTheme = (e: any) => {
        e.stopPropagation();
    };

    const addSettingsPopupListener = (e: any) => {
        if (e.target.id !== 'settings-menu-341'
            && e.target.id !== 'settings-button-34341'
        ) {
            props.set_settings_popup_visible(false);
        }
    };

    React.useEffect(() => {
        if (props.settings_popup_visible) {
            document.addEventListener('click', addSettingsPopupListener);
        }
        else {
            document.removeEventListener('click', addSettingsPopupListener);
        }
        return () => {
            document.removeEventListener('click', addSettingsPopupListener);
        }
    }, [props.settings_popup_visible]);

    return (
        <>
            <div id='settings-menu-341'
                className={styles['settings-popup']}
                onClick={onSettingsClick}
                style={props.settings_popup_visible ? {visibility: 'visible'} : {visibility: 'hidden'}}
            >
                <div id='settings-menu-341'
                    onClick={onSettingsClick}
                    className={styles['theme-button-container']}
                >
                    <span id='settings-menu-341'
                        onClick={onSettingsClick}
                        className={styles['theme-text']}
                    >Theme</span>
                    <div id='settings-menu-341'
                        onClick={changeTheme} className={styles['theme-switching']}>
                        <div  id='settings-menu-341'
                            onClick={onSettingsClick}
                            style={{left: '3px'}}
                            className={styles['switcher-mark']}
                        ></div>
                    </div>
                </div>
            </div>
        </>
    );
}