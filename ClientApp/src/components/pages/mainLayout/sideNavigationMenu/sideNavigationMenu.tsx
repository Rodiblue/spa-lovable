import React from 'react';
import styles from './sideNavigationMenu.module.scss';
import { BottomMenu } from './bottomMenu/bottomMenu';
import { MenuTree } from './menuTree/menuTree';

interface ISideNavigationMenuProps {
    compactMode: boolean;
    className: string;
    selectedItem: string;
    onItemClick: (path: string) => void;
    items: Array<{ id: number; text: string; path: string }>;
    userMenuItems: Array<{ id: string; text: string }>;
    user: { name: string; email: string };
    toggleMenu: () => void;
    isMenuOpened: boolean;
}

export const SideNavigationMenu: React.FC<ISideNavigationMenuProps> = (props) => {
    return (
        <div
            className={`${props.className} ${props.compactMode ? `${styles['side-navigation-menu-3498101']} ${styles['compactMode']}` : styles['side-navigation-menu-3498101']}`}
            onClick={props.toggleMenu}
        >
            <div className={styles['side-bar-content']}>
                <div className={styles['logo-container']}>
                    <a href="/#/spheres">
                    </a>
                </div>
                <MenuTree
                    items={props.items}
                    selectedItem={props.selectedItem}
                    compactMode={props.compactMode}
                    onItemClick={props.onItemClick}
                />
            </div>
            <BottomMenu
                openMenu={props.toggleMenu}
                compactMode={props.compactMode}
                userMenuItems={props.userMenuItems}
                user={props.user}
            />
        </div>
    );
}