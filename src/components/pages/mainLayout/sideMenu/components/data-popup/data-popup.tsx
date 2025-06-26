import React from 'react';
import styles from './data-popup.module.scss';

interface IDataPopupProps {
    isDataPopupOpened: boolean;
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
    activePopup: string | null;
}

const SpherePopupContent = () => <div>Sphere Space Content</div>;
const WorkplacePopupContent = () => <div>Workplace Content</div>;

export const DataPopup: React.FC<IDataPopupProps> = (props) => {

    // Method to handle click on data-popup-wrap (closes popup)
    const handleWrapClick = (e: any) => {
        e.stopPropagation();
        props.setIsDataPopupOpened(false);
    };

    // Method to handle click on data-popup (does nothing, just stops propagation)
    const handlePopupClick = (e: any) => {
        e.stopPropagation();
    };

    return (
        <div className={`${styles['container']}${props.isDataPopupOpened ? ` ${styles['opened']}` : ''}`}>
            <div className={styles['data-popup-wrap']} onClick={handleWrapClick}/>
            <div className={styles['data-popup']} onClick={handlePopupClick}>
                <div className={styles['content']}>
                    {props.activePopup === 'sphere' && <SpherePopupContent />}
                    {props.activePopup === 'workplace' && <WorkplacePopupContent />}
                </div>
            </div>
        </div>
    );
};