import React from 'react';
import styles from './data-popup.module.scss';
import { SphereSpace } from './components/sphereSpace/sphereSpace';
import { EPageContentType, EPopupContentType } from '../../sideMenu';
import { AnalysisSpace } from './components/workplaceSpace/analysisSpace';
import { AccountSettingsPopup } from './components/accountSettingsPopup/accountSettingsPopup';
import { IProject } from '../../../../../../models';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../redux/reducers';

interface IDataPopupProps {
    isDataPopupOpened: boolean;
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
    popupContentType: EPopupContentType;
    setPopupContentType: (popupContentType: EPopupContentType) => void;
    setPageContentType: (pageContentType: EPageContentType) => void;
}

export const DataPopup: React.FC<IDataPopupProps> = (props) => {
    // STATE
    const selectedProject: IProject | undefined = useSelector((state: RootState) => state.appData.selectedProject);

    // Method to handle click on data-popup-wrap (closes popup)
    const handleWrapClick = (e: any) => {
        e.stopPropagation();
        if (selectedProject !== undefined) {
            props.setIsDataPopupOpened(false);
            props.setPopupContentType(EPopupContentType.NONE);
        }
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
                    setPageContentType={props.setPageContentType}
                />);
            case EPopupContentType.ANALYSIS_SPACE:
                return (<AnalysisSpace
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