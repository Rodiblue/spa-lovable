import React from 'react';
import styles from './data-popup.module.scss';
import { SphereSpace } from './components/sphereSpace/sphereSpace';
import { EPopupContentType } from '../../sideMenu';
import { AccountSettingsPopup } from './components/accountSettingsPopup/accountSettingsPopup';
import { IProject } from '../../../../../../models';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../redux/reducers';
import { NoSelectedSphereComment } from './components/noSelectedSphereComment/noSelectedSphereComment';
import { EPageContentType } from '../../../../../../redux/reducers/mainLayout.reducer';

interface IDataPopupProps {
    isDataPopupOpened: boolean;
    setIsDataPopupOpened: (isDataPopupOpened: boolean) => void;
    popupContentType: EPopupContentType;
    setPopupContentType: (popupContentType: EPopupContentType) => void;
    updatePageContentType: (pageContentType: EPageContentType) => void;
    selectSphereSpacePopup: () => void;
}

export const DataPopup: React.FC<IDataPopupProps> = (props) => {
    // REDUX
    const selectedProject: IProject | undefined = useSelector((state: RootState) => state.appData.selectedProject);

    // Method to handle click on data-popup-wrap (closes popup)
    const handleWrapClick = (e: any) => {
        e.stopPropagation();
        if (selectedProject !== undefined) {
            props.setIsDataPopupOpened(false);
        }
    };

    const getContentComponent = (): JSX.Element => {
        switch (props.popupContentType) {
            case EPopupContentType.SPHERE_SPACE:
                return (<SphereSpace
                    setIsDataPopupOpened={props.setIsDataPopupOpened}
                    setPopupContentType={props.setPopupContentType}
                    updatePageContentType={props.updatePageContentType}
                />);
            case EPopupContentType.ACCOUNT_SETTINGS:
                return (<AccountSettingsPopup/>);
            default:
                return <></>
        }
    };

    return (
        <div className={`${styles['container']}${props.isDataPopupOpened ? ` ${styles['opened']}` : ''}`}>
            <div className={styles['data-popup-wrap']} onClick={handleWrapClick}
                style={selectedProject && {cursor: 'pointer'}}
            />
            {selectedProject === undefined && (
                    <NoSelectedSphereComment
                        selectSphereSpacePopup={props.selectSphereSpacePopup}
                    />
                )
            }
            {getContentComponent()}
        </div>
    );
};