import React, { ReactNode } from 'react';
import styles from './iconButton.module.scss';

interface IIconButtonProps {
    buttonSize?: 'XXS' | 'XS' | 'small' | 'medium' | 'large';
    buttonStyle?: 'primary' | 'secondary' | 'tertiary';
    onClick: (e: any) => any;
    icon: ReactNode;
    style?: any;
    className?: string;
    as?: 'button' | 'div';
    role?: string;
    tabIndex?: number;
}

export const IconButton: React.FC<IIconButtonProps> = (
    {
        buttonSize = 'small',
        buttonStyle = 'primary',
        onClick,
        icon,
        style,
        className,
        as = 'button',
        role,
        tabIndex
    }
) => {
    const Component = as === 'div' ? 'div' : 'button';
    return (
        <Component
            className={`${styles['icon-button']} ${styles[buttonSize]} ${styles[buttonStyle]} ${className ?? ''}`}
            onClick={onClick}
            style={style ?? {}}
            role={role}
            tabIndex={tabIndex}
            {...(as !== 'div' ? { type: 'button' } : {})}
        >
            <div className={styles['icon-container']}>{icon}</div>
        </Component>
    );
};