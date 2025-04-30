import React from 'react';
import styles from './menuTree.module.scss';

interface IMenuTreeProps {
    items: Array<{ id: number; text: string; path: string }>;
    selectedItem: string;
    compactMode: boolean;
    onItemClick: (path: string) => void;
}

export const MenuTree: React.FC<IMenuTreeProps> = (props) => {
    const renderMenuItem = (item: { id: number; text: string; path: string }, key: number): JSX.Element => {
        return (
            <div key={key}>
                <button 
                    className={props.selectedItem === item.path ? `${styles['tree-element-type-one']} ${styles['selected']}` : styles['tree-element-type-one']}
                    onClick={() => props.onItemClick(item.path)}
                >
                    <div className={styles['icon-container']}></div>
                    <div className={styles['text-container']}>{item.text}</div>
                </button>
            </div>
        );
    };

    return (
        <div className={props.compactMode ? `${styles['menu-tree-container']} ${styles['compact-mode']} ${styles['scrollbar-style']}` : `${styles['menu-tree-container']} ${styles['scrollbar-style']}`}>
            <div>
                {props.items.map((item, key) => renderMenuItem(item, key))}
            </div>
        </div>
    );
}