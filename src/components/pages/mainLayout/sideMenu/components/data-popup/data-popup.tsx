import React from 'react';
import styles from './data-popup.module.scss';
import { SphereSpace } from './components/sphereSpace/sphereSpace';
import { EPopupContentType } from '../../sideMenu';
import { WorkplaceSpace } from './components/workplaceSpace/workplaceSpace';

interface IDataPopupProps {
    isDataPopupOpened: boolean;
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
    activePopup: string | null;
    popupContentType: EPopupContentType;
}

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

    const getContentComponent = (): JSX.Element => {
        switch (props.popupContentType) {
            case EPopupContentType.SPHERE_SPACE:
                return (<SphereSpace
                    setIsDataPopupOpened={props.setIsDataPopupOpened}
                />);
            case EPopupContentType.WORKPLACE_SPACE:
                return (<WorkplaceSpace/>);
            default:
                return <></>
        }
    };

    return (
        <div className={`${styles['container']}${props.isDataPopupOpened ? ` ${styles['opened']}` : ''}`}>
            <div className={styles['data-popup-wrap']} onClick={handleWrapClick}/>
            <div className={styles['data-popup']} onClick={handlePopupClick}>
                <div className={styles['content']}>
                    {/* {props.activePopup === 'sphere' && <SpherePopupContent />} */}
                    {props.activePopup === 'workplace' && <WorkplacePopupContent />}
                    {getContentComponent()}
                </div>
            </div>
        </div>
    );
};