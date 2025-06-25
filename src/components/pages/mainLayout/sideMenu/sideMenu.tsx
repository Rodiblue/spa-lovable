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

    const changeIsDataPopupOpened = (e: any) => {
        setIsDataPopupOpened(!isDataPopupOpened);
    };

    return (
        <div className={`${styles['side-menu']}${isSideMenu ? ` ${styles['opened']}` : ''}`}
            onClick={(e: any) => {setIsSideMenu(!isSideMenu)}}
        >
            <div className={styles['content']}
                onClick={(e: any) => {console.log('TEST')}}
            >
                <MynrButton
                    onClick={changeIsDataPopupOpened}
                    text='Sphere space'
                    buttonSize='large'
                />
                <MynrButton
                    onClick={changeIsDataPopupOpened}
                    text='Workplace'
                    buttonSize='medium'
                    buttonColor='negative'
                    buttonStyle='secondary'
                />
                <MynrButton
                    onClick={changeIsDataPopupOpened}
                    text='Steering cockpit'
                    buttonSize='XS'
                    buttonColor='positive'
                    buttonStyle='secondary'
                />
                <MynrButton
                    onClick={changeIsDataPopupOpened}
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