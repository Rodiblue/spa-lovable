import React from 'react';
import styles from './bottomMenu.module.scss';

interface IBottomMenuProps {
    compactMode: boolean;
    openMenu: () => void;
    userMenuItems: Array<{ id: string; text: string }>;
    user: { name: string; email: string };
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