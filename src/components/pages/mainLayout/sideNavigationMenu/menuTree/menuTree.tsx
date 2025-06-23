import React from 'react';
import styles from './menuTree.module.scss';

// Types
type MenuItem = {
    id: number;
    text: string;
    path: string;
};

interface MenuTreeProps {
    items: MenuItem[];
    selectedItem: string;
    compactMode: boolean;
    onItemClick: (path: string) => void;
}

export const MenuTree: React.FC<MenuTreeProps> = (props) => {
    const getMenuItemClasses = (path: string): string => {
        const baseClass = styles['tree-element-type-one'];
        const selectedClass = props.selectedItem === path ? styles['selected'] : '';
        return `${baseClass} ${selectedClass}`.trim();
    };

    const getContainerClasses = (): string => {
        const baseClasses = [styles['menu-tree-container'], styles['scrollbar-style']];
        if (props.compactMode) {
            baseClasses.push(styles['compact-mode']);
        }
        return baseClasses.join(' ');
    };

    const handleItemClick = (path: string) => {
        props.onItemClick(path);
    };

    const renderMenuItem = (item: MenuItem, index: number): JSX.Element => (
        <div key={item.id}>
            <button 
                className={getMenuItemClasses(item.path)}
                onClick={() => handleItemClick(item.path)}
                aria-current={props.selectedItem === item.path ? 'page' : undefined}
                aria-label={item.text}
            >
                <div className={styles['icon-container']} aria-hidden="true" />
                <div className={styles['text-container']}>{item.text}</div>
            </button>
        </div>
    );

    return (
        <nav 
            className={getContainerClasses()}
            aria-label="Navigation menu"
        >
            <div role="menu">
                {props.items.map((item, index) => renderMenuItem(item, index))}
            </div>
        </nav>
    );
};