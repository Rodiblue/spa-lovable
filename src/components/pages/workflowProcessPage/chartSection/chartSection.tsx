import React from 'react';
import styles from './chartSection.module.scss';

interface IChartSectionProps {
}

export const ChartSection: React.FC<IChartSectionProps> = () => {
    return (
        <div className={styles['chart-section']}></div>
    );
};