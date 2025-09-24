import React, { ReactNode } from 'react';
import styles from './iconButton.module.scss';

interface IIconButtonProps {
    buttonSize?: 'XXS' | 'XS' | 'small' | 'medium' | 'large';
    buttonStyle?: 'primary' | 'secondary' | 'tertiary';
    onClick: (e: any) => any;
    icon: ReactNode;
    style?: any;
    className?: string;
}

export const IconButton: React.FC<IIconButtonProps> = (
    {
        buttonSize = 'small',
        buttonStyle = 'primary',
        onClick,
        icon,
        style,
        className
    }
) => {
    return (
        <button
            className={`${styles['icon-button']} ${styles[buttonSize]} ${styles[buttonStyle]} ${className ?? ''}`}
            onClick={onClick}
            style={style ?? {}}
        >
            <div className={styles['icon-container']}>{icon}</div>
        </button>
    );
};