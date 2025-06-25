import React from 'react';
import styles from './mynrButton.module.scss';

interface IMynrButtonProps {
    buttonSize?: 'XS' | 'small' | 'medium' | 'large';
    onClick: (e: any) => any;
    icon?: JSX.Element;
    iconPosition?: 'before' | 'after';
    text?: string;
    buttonColor?: 'primary-color' | 'negative' | 'positive';
    buttonStyle?: 'primary' | 'secondary' | 'tertiary';
}

export const MynrButton: React.FC<IMynrButtonProps> = (
    {
        buttonSize = 'small',
        onClick,
        icon,
        iconPosition = 'before',
        text,
        buttonColor = 'positive',
        buttonStyle = 'primary',
    }
) => {


    return (
        <button className={`${styles['mynr-button']} ${styles[buttonSize]} ${styles[iconPosition]} ${styles[buttonColor]} ${styles[buttonStyle]}`}
            onClick={onClick}
        >
            {iconPosition === 'before' && icon !== undefined ?
                <div className={styles['icon-container']}>{icon}</div>
                :
                <></>
            }
            {text !== undefined ?
                <span className={styles['text']}>{text}</span>
                :
                <></>
            }
            {iconPosition === 'after' && icon !== undefined ?
                <div className={styles['icon-container']}>{icon}</div>
                :
                <></>
            }
        </button>
    );
};