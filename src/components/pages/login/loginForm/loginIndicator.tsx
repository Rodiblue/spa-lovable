import React from 'react';
import styles from './loginIndicator.module.scss';

interface LoginIndicatorProps {
    src: string;
}

export const LoginIndicator: React.FC<LoginIndicatorProps> = ({ src }) => (
    <div className={styles.wrapper}>
        <img 
            src={src} 
            alt="Login Indicator" 
            className={styles.pulsatingImage}
        />
    </div>
);


