import React from 'react';
import styles from './data-popup.module.scss';

interface IDataPopupProps {
    isDataPopupOpened: boolean;
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
}

export const DataPopup: React.FC<IDataPopupProps> = (props) => {

    const ChangeIsDataPopupOpened = (e: any) => {
        e.stopPropagation();
        props.setIsDataPopupOpened(false);
    };

    return (
        <div className={`${styles['container']}${props.isDataPopupOpened ? ` ${styles['opened']}` : ''}`}>
            <div className={styles['data-popup-wrap']}
                onClick={ChangeIsDataPopupOpened}>
            </div>
            <div className={styles['data-popup']}>
                <div className={styles['content']}></div>
            </div>
        </div>
    );
};