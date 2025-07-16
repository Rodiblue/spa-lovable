import React from 'react';
import styles from './resultSection.module.scss';

interface IResultSectionProps {
}

export const ResultSection: React.FC<IResultSectionProps> = () => {
    return (
        <div className={styles['result-section']}></div>
    );
};