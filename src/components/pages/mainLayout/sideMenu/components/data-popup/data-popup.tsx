import React from 'react';
import styles from './data-popup.module.scss';
import { SphereSpace } from './components/sphereSpace/sphereSpace';
import { EPopupContentType } from '../../sideMenu';
import { WorkplaceSpace } from './components/workplaceSpace/workplaceSpace';
import { AccountSettingsPopup } from './components/accountSettingsPopup/accountSettingsPopup';

interface IDataPopupProps {
    isDataPopupOpened: boolean;
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
    popupContentType: EPopupContentType;
    setPopupContentType: (popupContentType: EPopupContentType) => void;
}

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

    const getContentComponent = (): JSX.Element => {
        switch (props.popupContentType) {
            case EPopupContentType.SPHERE_SPACE:
                return (<SphereSpace
                    setIsDataPopupOpened={props.setIsDataPopupOpened}
                    setPopupContentType={props.setPopupContentType}
                />);
            case EPopupContentType.ANALYSIS_SPACE:
                return (<WorkplaceSpace
                    setIsDataPopupOpened={props.setIsDataPopupOpened}
                />);
            case EPopupContentType.ACCOUNT_SETTINGS:
                return (<AccountSettingsPopup/>);
            default:
                return <></>
        }
    };

    return (
        <div className={`${styles['container']}${props.isDataPopupOpened ? ` ${styles['opened']}` : ''}`}>
            <div className={styles['data-popup-wrap']} onClick={handleWrapClick}/>
            <div className={styles['data-popup']} onClick={handlePopupClick}>
                <div className={styles['content']}>
                    {getContentComponent()}
                </div>
            </div>
        </div>
    );
};