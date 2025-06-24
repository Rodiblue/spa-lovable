import React from 'react';
import styles from './sideMenu.module.scss';

interface ISideMenuProps {
}

export const SideMenu: React.FC<ISideMenuProps> = (props) => {
    // STATE
    const [isSideMenu, setIsSideMenu] = React.useState<boolean>(true);

    return (
        <div className={`${styles['side-menu']}${isSideMenu ? ` ${styles['opened']}` : ''}`}
            onClick={(e: any) => {setIsSideMenu(!isSideMenu)}}
        >
            
        </div>
    );
};