import React from 'react';
import styles from './kpi-complexity-card.module.scss';
import ArrowUpRightIcon from '../../../../../../assets/overview/arrow-up-right.svg?react';
import ArrowDownRightIcon from '../../../../../../assets/overview/arrow-down-right.svg?react';
import ChartOneIcon from '../../../../../../assets/overview/chart-1.svg?react';
import MaterialsIcon from '../../../../../../assets/overview/materal-24-icon.svg?react';
import CustomersIcon from '../../../../../../assets/overview/customers-24-icon.svg?react';
import SuppliersIcon from '../../../../../../assets/overview/suppliers-24-icon.svg?react';
import { IOverviewFunctionElement } from '../../../../../../pages/overview/overview';

interface IProductKpiProps {
    name: string;
    mainData: IOverviewFunctionElement;
    trendData: IOverviewFunctionElement;
}

export const KpiComplexityCard: React.FC<IProductKpiProps> = (props) => {

    const getCardIcon = (): JSX.Element => {
        if (props.name === 'Materials') {
            return (
                <MaterialsIcon/>
            );
        }
        else if (props.name === 'Customers') {
            return (
                <CustomersIcon/>
            );
        }
        else if (props.name === 'Suppliers') {
            return (
                <SuppliersIcon/>
            );
        }
        else {
            return (
                <ChartOneIcon/>
            );
        }
    };

    // const getTrendBigIcon = (): JSX.Element => {
    //     if (Number(props.trendData.value_y) >= 0) {
    //         return (
    //             <BigArrowUpIcon/>
    //         );
    //     }
    //     else {
    //         return (
    //             <BigArrowDownIcon/>
    //         );
    //     }
    // };

    const getTrendSmallIcon = (): JSX.Element => {
        if (Number(props.trendData.value_y) > 0) {
            return (
                <ArrowUpRightIcon/>
            );
        }
        else if (Number(props.trendData.value_y) < 0) {
            return (
                <ArrowDownRightIcon/>
            );
        }
        else {
            return (
                <></>
            );
        }
    };

    const getMainDataValue = (): string => {
        var valueText: string = `${props.mainData.value_y}`;
        return valueText;
    };

    const getTrendDataValue = (): string => {
        var valueText: string = '';
        if (Number(props.trendData.value_y) === 0) {
            valueText = '0%';
        }
        else if (Number(props.trendData.value_y) > 0) {
            valueText = `+${(Number(props.trendData.value_y) * 100).toFixed(1)}%`;
        }
        else {
            valueText = `${(Number(props.trendData.value_y) * 100).toFixed(1)}%`;
        }
        return valueText;
    };

    return (
        <div className={styles.kpiCard}>
            <div className={styles.oneRow}>
                <div className={styles.nameRow}>
                    <div className={styles.beforePart}>
                        <div className={styles.cardIcon}>
                            {getCardIcon()}
                        </div>
                        <div className={styles.name}>{props.name}</div>
                    </div>
                    <div className={styles.afterPart}>
                        {/* <div className={styles.trendIcon}>{getTrendBigIcon()}</div> */}
                    </div>
                </div>
                <div className={styles.infoRow}>
                    <div className={styles.infoText}>{getMainDataValue()}</div>
                    {/* <div className={styles.chartIconContainer}>
                        <ChartTwoIcon  className={styles.iconChartTwo}/>
                        <div className={styles.iconBackground}>
                            <ChartTwoBackgroundIcon/>
                        </div>
                    </div> */}
                </div>
            </div>
            <div className={styles.twoRow}>
                <div className={styles.beforePart}>
                    <div className={styles.perCentText}>{getTrendDataValue()}</div>
                    <div className={styles.trendArrowIcon}>{getTrendSmallIcon()}</div>
                </div>
                <div className={styles.afterPart}>
                    <div className={styles.trendText}>Trend</div>
                </div>
            </div>
        </div>
    );
};