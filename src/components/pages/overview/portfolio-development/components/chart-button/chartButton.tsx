import React, { useCallback, memo } from 'react';
import styles from './chartButton.module.scss';
import CheckIcon from '../../../../../../assets/overview/check-20-icon.svg?react';
import { IChartInfo } from '../../portfolioDevelopment';

interface IChartButtonProps {
    data: IChartInfo;
    changeChartVisibility: (chartName: string) => void;
}

export const ChartButton: React.FC<IChartButtonProps> = memo((props) => {
    const handleClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        props.changeChartVisibility(props.data.chartName);
    }, [props.data.chartName, props.changeChartVisibility]);

    const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            props.changeChartVisibility(props.data.chartName);
        }
    }, [props.data.chartName, props.changeChartVisibility]);

    const checkboxStyle = props.data.isVisible 
        ? { backgroundColor: '#F6FFFC', border: '0.5px solid #343E4A' } 
        : {};

    const circleStyle = { backgroundColor: props.data.color };

    return (
        <button 
            className={styles['chart-button']}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            aria-pressed={props.data.isVisible}
            aria-label={`Toggle visibility of ${props.data.chartName} chart`}
            title={`Click to ${props.data.isVisible ? 'hide' : 'show'} ${props.data.chartName} chart`}
            type="button"
        >
            <div 
                className={styles['check-box-container']}
                style={checkboxStyle}
                aria-hidden="true"
            >
                {props.data.isVisible && <CheckIcon aria-hidden="true" />}
            </div>
            <div className={styles['circle-container']} aria-hidden="true">
                <div 
                    className={styles['circle']}
                    style={circleStyle}
                />
            </div>
            <span className={styles['text']}>{props.data.chartName}</span>
        </button>
    );
});

ChartButton.displayName = 'ChartButton';