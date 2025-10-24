import React, { ReactNode } from 'react';
import styles from './tabButton.module.scss';

interface ITabButtonProps {
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
    children: ReactNode;
    disabled?: boolean;
    selected?: boolean;
}

export const TabButton: React.FC<ITabButtonProps> = (props) => {
    return (
        <button
            className={styles['tab-button']}
            onClick={props.onClick}
            disabled={props.disabled ?? false}
        >
            <div
                className={`${styles['tab-button-content']} ${props.selected ? styles['selected'] : ''}`}
            >
                {props.children}
            </div>
        </button>
    );
};