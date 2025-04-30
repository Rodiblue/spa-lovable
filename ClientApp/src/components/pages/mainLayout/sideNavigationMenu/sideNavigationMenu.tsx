import React from 'react';
import styles from './sideNavigationMenu.module.scss';
import { BottomMenu } from './bottomMenu/bottomMenu';
import { MenuTree } from './menuTree/menuTree';

// Types
type MenuItem = {
    id: number;
    text: string;
    path: string;
};

type UserMenuItem = {
    id: string;
    text: string;
};

type User = {
    name: string;
    email: string;
};

interface SideNavigationMenuProps {
    compactMode: boolean;
    className: string;
    selectedItem: string;
    onItemClick: (path: string) => void;
    items: MenuItem[];
    userMenuItems: UserMenuItem[];
    user: User;
    toggleMenu: () => void;
    isMenuOpened: boolean;
}

export const SideNavigationMenu: React.FC<SideNavigationMenuProps> = (props) => {
    const menuClasses = [
        props.className,
        styles['side-navigation-menu-3498101'],
        props.compactMode ? styles['compactMode'] : ''
    ].filter(Boolean).join(' ');

    return (
        <div
            className={menuClasses}
            onClick={props.toggleMenu}
            role="navigation"
            aria-label="Main navigation"
        >
            <div className={styles['side-bar-content']}>
                <div className={styles['logo-container']}>
                    <a href="/#/spheres" aria-label="Home">
                        {/* Logo content can be added here */}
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
};