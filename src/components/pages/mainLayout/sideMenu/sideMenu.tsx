import React from 'react';
import styles from './sideMenu.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import { DataPopup } from './components/data-popup/data-popup';
import { useNavigate } from 'react-router-dom';

interface ISideMenuProps {
}

export enum EPopupContentType {
    SPHERE_SPACE,
    WORKPLACE_SPACE
}

export const SideMenu: React.FC<ISideMenuProps> = (props) => {
    // STATE
    const [isSideMenu, setIsSideMenu] = React.useState<boolean>(true);
    const [isDataPopupOpened, setIsDataPopupOpened] = React.useState<boolean>(true);
    const [activePopup, setActivePopup] = React.useState<string | null>(null);
    const navigate = useNavigate();
    const [popupContentType, setPopupContentType] = React.useState<EPopupContentType>(EPopupContentType.SPHERE_SPACE);

    // Method to toggle side menu
    const handleSideMenuContentClick = (e: any) => {
        setIsSideMenu(!isSideMenu);
    };

    // Method to toggle data popup
    const toggleDataPopup = (e: any) => {
        setIsDataPopupOpened(!isDataPopupOpened);
    };

    // Method for button click (stops propagation and toggles data popup)
    const handleButtonClick = (type: string) => (e: any) => {
        e.stopPropagation();
        if (type === 'sphere') {
            setActivePopup(type);
            setIsDataPopupOpened(true);
            setPopupContentType(EPopupContentType.SPHERE_SPACE);
        } else if (type === 'workplace') {
            setActivePopup(type);
            setIsDataPopupOpened(true);
            setPopupContentType(EPopupContentType.WORKPLACE_SPACE);
        } else if (type === 'cockpit') {
            navigate('/cockpit');
        } else if (type === 'decisionpool') {
            navigate('/decisionpool');
        }
    };

    return (
        <div className={`${styles['side-menu']}${isSideMenu ? ` ${styles['opened']}` : ''}`}
        >
            <div className={styles['content']}
                onClick={handleSideMenuContentClick}
            >
                <MynrButton
                    onClick={handleButtonClick('sphere')}
                    text='Sphere space'
                    buttonSize='large'
                />
                <MynrButton
                    onClick={handleButtonClick('workplace')}
                    text='Workplace'
                    buttonSize='medium'
                    buttonColor='negative'
                    buttonStyle='secondary'
                />
                <MynrButton
                    onClick={handleButtonClick('cockpit')}
                    text='Steering cockpit'
                    buttonSize='XS'
                    buttonColor='positive'
                    buttonStyle='secondary'
                />
                <MynrButton
                    onClick={handleButtonClick('decisionpool')}
                    text='Decision pool'
                    buttonSize='small'
                    buttonColor='positive'
                    buttonStyle='tertiary'
                />
            </div>
            <DataPopup
                isDataPopupOpened={isDataPopupOpened}
                setIsDataPopupOpened={setIsDataPopupOpened}
                activePopup={activePopup}
                popupContentType={popupContentType}
                setPopupContentType={setPopupContentType}
            />
        </div>
    );
};