import React from 'react';
import styles from './userAccountPopup.module.scss';
import { ChangeImagePopup } from '../changeImagePopup/changeImagePopup';

interface IUserAccountPopupProps {
    user_account_popup_visible: boolean;
    set_user_account_popup_visible: Function;
    userMenuItems: any;
    set_user_settings: Function;
    user: any;
}

export const UserAccountPopup: React.FC<IUserAccountPopupProps> = (props: IUserAccountPopupProps) => {
    const [change_image_popup, set_change_image_popup] = React.useState<boolean>(false);


    
    const onChangeImageClick = (e: any) => {
        e.stopPropagation();
        set_change_image_popup(true);
    };

    const onUserAccountClick = (e: any) => {
        e.stopPropagation();
    };

    const onLogoutClick = (e: any) => {
        if (!change_image_popup) {
            props.userMenuItems[0].onClick();
        }
    };

    const adduserAccountPopupListener = (e: any) => {
        if (e.target.id !== 'user-account-1204'
            && !change_image_popup) {
            props.set_user_account_popup_visible(false);
        }
    };

    React.useEffect(() => {
        if (props.user_account_popup_visible) {
            document.addEventListener('click', adduserAccountPopupListener);
        }
        else {
            document.removeEventListener('click', adduserAccountPopupListener);
        }
        return () => {
            document.removeEventListener('click', adduserAccountPopupListener);
        }
    }, [props.user_account_popup_visible]);

    React.useEffect(() => {
    }, [])

    return (
        <>
            <div className={styles['user-account-popup']}
                onClick={onUserAccountClick}
                style={props.user_account_popup_visible ? {visibility: 'visible'} : {visibility: 'hidden'}}
            >
                <div className={styles['change-user-icon-button']}
                >
                    <div className={styles['cover-box']}
                        onClick={onChangeImageClick}
                        id='user-account-1204'
                    ></div>
                    <div className={styles['content']}>
                        <span className={styles['button-text']}>Change Image</span>
                        <div className={styles['image-container']}>
                            {/* <RxAvatar className={styles['user-image']}/>*/}
                        </div>
                    </div>
                </div>
                <div className={styles['logout-button']}
                >
                    <div className={styles['cover-box']}
                        onClick={onLogoutClick}
                        id='user-account-1204'
                    ></div>
                    <div className={styles['content']}>
                        <span className={styles['button-text']}>Logout</span>
                        <div className={'dx-icon-runner'}></div>
                    </div>
                </div>
            </div>
            <ChangeImagePopup
                change_image_popup={change_image_popup}
                set_change_image_popup={set_change_image_popup}
                set_user_settings={props.set_user_settings}
                user={props.user}
            />
        </>
    );
}