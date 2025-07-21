import React from 'react';
import styles from './chart-button.module.scss';
import CheckIcon from '../../../../../../assets/overview/check-20-icon.svg?react';
import { IChartInfo } from '../../portfolio-development';

interface IChartButton {
    data: IChartInfo;
    changeChartVisibility: (chart_name: string) => void;
}

export const ChartButton: React.FC<IChartButton> = (props) => {
    return (
        <button className={styles.chartButton}
            onClick={(e: any) => {props.changeChartVisibility(props.data.chartName)}}
        >
            <div className={styles.checkBoxContainer}
                style={props.data.isVisible ? {backgroundColor: '#F6FFFC', border: '0.5px solid #343E4A'} : {}}
            >
                {props.data.isVisible ?
                    <CheckIcon/>
                    :
                    <></>
                }
            </div>
            <div className={styles.circleContainer}>
                <div className={styles.circle}
                    style={{backgroundColor: props.data.color}}
                />
            </div>
            <div className={styles.text}>{props.data.chartName}</div>
        </button>
    );
};