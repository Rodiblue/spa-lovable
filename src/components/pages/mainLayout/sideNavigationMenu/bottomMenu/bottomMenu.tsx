import React from 'react';
import styles from './bottomMenu.module.scss';

// Types
type UserMenuItem = {
    id: string;
    text: string;
};

type User = {
    name: string;
    email: string;
};

interface IBottomMenuProps {
    compactMode: boolean;
    openMenu: () => void;
    userMenuItems: UserMenuItem[];
    user: User;
}

export const BottomMenu: React.FC<IBottomMenuProps> = (props) => {
    return (
        <div className={props.compactMode ? `${styles['bottom-menu']} ${styles['compact-mode']}` : styles['bottom-menu']}>
            <div className={styles['buttons-container']}></div>
            <div className={styles['user-panel-infor']}>
                <div className={styles['account-name']}>{props.user.name}</div>
                <div className={styles['account-image']}>
                    <div className={styles['user-image']}></div>
                </div>
            </div>
        </div>
    );
}