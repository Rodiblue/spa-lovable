import React, { ReactNode } from 'react';
import './common-styles.scss';
import './size-styles.scss';
import './icon-position-styles.scss';
import './primary-styles.scss';
import './secondary-styles.scss';
import './tertiary-styles.scss';

interface IMynrButtonProps {
    buttonSize?: 'XS' | 'small' | 'medium' | 'large';
    onClick?: (e: any) => any;
    icon?: ReactNode;
    iconPosition?: 'before' | 'after';
    iconPainting?: 'stroke-icon' | 'fill-icon';
    text?: string;
    buttonColor?: 'primary-color' | 'negative' | 'positive';
    buttonStyle?: 'primary' | 'secondary' | 'tertiary';
    disabled?: boolean;
}

export const MynrButton: React.FC<IMynrButtonProps> = (
    {
        buttonSize = 'small',
        onClick = () => {return null},
        icon,
        iconPosition = 'before',
        iconPainting = 'stroke-icon',
        text,
        buttonColor = 'positive',
        buttonStyle = 'primary',
        disabled = false,
    }
) => {

    return (
        <button className={`${buttonSize} ${iconPosition} ${buttonStyle} ${buttonColor} ${iconPainting}`}
            onClick={onClick}
            disabled={disabled}
            id={'mynr-button-3200098348'}
        >
            {icon !== undefined &&
                <div className={'icon-container'}>{icon}</div>
            }
            {text !== undefined &&
                <span className={'text'}>{text}</span>
            }
        </button>
    );
};