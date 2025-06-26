import React from 'react';
import styles from './sideMenu.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import { DataPopup } from './components/data-popup/data-popup';

interface ISideMenuProps {
}

export const SideMenu: React.FC<ISideMenuProps> = (props) => {
    // STATE
    const [isSideMenu, setIsSideMenu] = React.useState<boolean>(true);
    const [isDataPopupOpened, setIsDataPopupOpened] = React.useState<boolean>(true);

    // Method to toggle side menu
    const handleSideMenuContentClick = (e: any) => {
        setIsSideMenu(!isSideMenu);
    };

    // Method to toggle data popup
    const toggleDataPopup = (e: any) => {
        setIsDataPopupOpened(!isDataPopupOpened);
    };

    // Method for button click (stops propagation and toggles data popup)
    const handleButtonClick = (e: any) => {
        e.stopPropagation();
        toggleDataPopup(e);
    };

    return (
        <div className={`${styles['side-menu']}${isSideMenu ? ` ${styles['opened']}` : ''}`}
        >
            <div className={styles['content']}
                onClick={handleSideMenuContentClick}
            >
                <MynrButton
                    onClick={handleButtonClick}
                    text='Sphere space'
                    buttonSize='large'
                />
                <MynrButton
                    onClick={handleButtonClick}
                    text='Workplace'
                    buttonSize='medium'
                    buttonColor='negative'
                    buttonStyle='secondary'
                />
                <MynrButton
                    onClick={handleButtonClick}
                    text='Steering cockpit'
                    buttonSize='XS'
                    buttonColor='positive'
                    buttonStyle='secondary'
                />
                <MynrButton
                    onClick={handleButtonClick}
                    text='Decision pool'
                    buttonSize='small'
                    buttonColor='positive'
                    buttonStyle='tertiary'
                />
            </div>
            <DataPopup
                isDataPopupOpened={isDataPopupOpened}
                setIsDataPopupOpened={setIsDataPopupOpened}
            />
        </div>
    );
};