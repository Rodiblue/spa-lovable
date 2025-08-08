import React from 'react';
import styles from './kpiCards.module.scss';
import RevenueICon from './../../../../assets/sideMenu/currencyCircleDollar-32.svg?react';
import MarginICon from './../../../../assets/sideMenu/chartLineUp-32.svg?react';
import QuantityICon from './../../../../assets/sideMenu/cube-32.svg?react';
import MarketShareICon from './../../../../assets/sideMenu/chartPieSlice-32.svg?react';
import ArrownUpRightICon from './../../../../assets/sideMenu/arrow-up-right-24.svg?react';
import ArrowDownRightICon from './../../../../assets/sideMenu/arrow-down-right-24.svg?react';

interface IKpiCardsProps {
    data: any[];
}

export const KpiCards: React.FC<IKpiCardsProps> = (props) => {

    const getTrendDataValue = (trendValue: number): string => {
        var valueText: string = '';
        if (trendValue === 0) {
            valueText = '0';
        }
        else if (trendValue > 0) {
            valueText = `+${(trendValue * 100).toFixed(1)}`;
        }
        else {
            valueText = `${(trendValue * 100).toFixed(1)}`;
        }
        return valueText;
    };

    const getTrendConent = (element: any): JSX.Element => {
        let categoryIcon: JSX.Element = <>
            <div className={styles['per-cent-value']}>{getTrendDataValue(element.trendValue)}%</div>
            <div className={styles['icon-container']}></div>
        </>;
        if (element.trendValue > 0) {
            categoryIcon = <>
            <div className={`${styles['per-cent-value']} ${styles['plus-trend']}`}>{getTrendDataValue(element.trendValue)}%</div>
            <div className={styles['icon-container']}>
                <ArrownUpRightICon/>
            </div>
        </>;
        }
        else if (element.trendValue < 0) {
            categoryIcon = <>
            <div className={`${styles['per-cent-value']} ${styles['minus-trend']}`}>{getTrendDataValue(element.trendValue)}%</div>
            <div className={styles['icon-container']}>
                <ArrowDownRightICon/>
            </div>
        </>;
        }
        return categoryIcon;
    };

    const getCategoryIcon = (categoryName: string): JSX.Element => {
        let categoryIcon: JSX.Element = <></>;
        if (categoryName === 'Revenue') {
            categoryIcon = <div
                className={`${styles['icon-container']} ${styles['revenue-category']}`}
            ><RevenueICon/></div>;
        }
        else if (categoryName === 'Margin') {
            categoryIcon = <div
                className={`${styles['icon-container']} ${styles['margin-category']}`}
            ><MarginICon/></div>;
        }
        else if (categoryName === 'Quantity') {
            categoryIcon = <div
                className={`${styles['icon-container']} ${styles['quantity-category']}`}
            ><QuantityICon/></div>;
        }
        else if (categoryName === 'Market share') {
            categoryIcon = <div
                className={`${styles['icon-container']} ${styles['market-share-category']}`}
            ><MarketShareICon/></div>;
        }
        return categoryIcon;
    };

    const getKpiCardComponents = (): JSX.Element[] => {
        const kpiCardComponents: JSX.Element[] = [];
        props.data.forEach((element: any, index: number) => {
            kpiCardComponents.push(
                <div className={styles['kpi-card']}
                    key={index}
                >
                    <div className={styles['kpi-card-content']}>
                        <div className={styles['one-row']}>
                            <div className={styles['before-part']}>
                                <div className={styles['category-name']}>{element.categoryName}</div>
                                <div className={styles['category-value']}>{element.value}</div>
                            </div>
                            <div className={styles['after-part']}>
                                {getCategoryIcon(element.categoryName)}
                            </div>
                        </div>
                        <div className={styles['two-row']}>
                            <div className={styles['before-part']}>
                                {getTrendConent(element)}
                            </div>
                            <div className={styles['after-part']}>
                                <div className={styles['text']}>Trend</div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        })
        return kpiCardComponents;
    };

    return (
        <div className={styles['kpi-cards']}>
            {getKpiCardComponents()}
        </div>
    );
};