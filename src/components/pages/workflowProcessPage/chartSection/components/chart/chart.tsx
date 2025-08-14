import React from 'react';
import styles from './chart.module.scss';

interface IChartProps {}

export const Chart: React.FC<IChartProps> = () => {

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        const elemTest = document.getElementById('chart-test');
        // if (elemTest !== null && elemTest.parentNode !== null) {
        //     elemTest.parentNode.removeChild(elemTest);
        // }

        elemTest!.style.backgroundColor = 'blue';
    };

    return (
        <div className={styles['chart']}>
            <button
                id={'chart-test'}
                onClick={(e) => {handleClick(e)}}
            ></button>
        </div>
    );
};