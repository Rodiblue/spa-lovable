import React, { ReactNode } from 'react';
import styles from './mynrButton.module.scss';

interface IMynrButtonProps {
    buttonSize?: 'XS' | 'small' | 'medium' | 'large';
    onClick: (e: any) => any;
    icon?: ReactNode;
    iconPosition?: 'before' | 'after';
    text?: string;
    buttonColor?: 'primary-color' | 'negative' | 'positive';
    buttonStyle?: 'primary' | 'secondary' | 'tertiary';
    width?: string;
    style?: any;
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
        width
    }
) => {

    const buttonIcon = React.useMemo(() => {
        return icon;
    }, [icon]);

    return (
        <button className={`${styles['mynr-button']} ${styles[buttonSize]} ${styles[iconPosition]} ${styles[buttonColor]} ${styles[buttonStyle]}`}
            onClick={onClick}
            style={width !== undefined ? {width: width} : {}}
        >
            {iconPosition === 'before' && icon !== undefined ?
                <div className={styles['icon-container']}>{buttonIcon}</div>
                :
                <></>
            }
            {text !== undefined ?
                <span className={styles['text']}>{text}</span>
                :
                <></>
            }
            {iconPosition === 'after' && icon !== undefined ?
                <div className={styles['icon-container']}>{buttonIcon}</div>
                :
                <></>
            }
        </button>
    );
};