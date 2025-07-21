import React from 'react';
import styles from './product-kpi.module.scss';
import { IOverviewFunctionElement } from '../../../../../pages/overview/overview';
import ArrowUpRightIcon from '../../../../../assets/overview/arrow-up-right.svg?react';
import ArrowDownRightIcon from '../../../../../assets/overview/arrow-down-right.svg?react';
import ChartOneIcon from '../../../../../assets/overview/chart-1.svg?react';
import BoxIcon from '../../../../../assets/overview/package-box.svg?react';
import ChartPieIcon from '../../../../../assets/overview/chart-pie-1.svg?react';
import EarningsIcon from '../../../../../assets/overview/earnings.svg?react';

interface IProductKpiProps {
    name: string;
    mainData: IOverviewFunctionElement;
    trendData: IOverviewFunctionElement;
}

export const ProductKpi: React.FC<IProductKpiProps> = (props) => {

    const getCardIcon = (): JSX.Element => {
        if (props.name === 'Quantity') {
            return (
                <BoxIcon/>
            );
        }
        else if (props.name === 'Margin') {
            return (
                <ChartPieIcon/>
            );
        }
        else if (props.name === 'Market Share') {
            return (
                <EarningsIcon/>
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
        var valueText: string = '';
        if (props.name === 'Revenue' || props.name === 'Sales Quantity' || props.name === 'Margin') {
            valueText = `${props.mainData.value_y.toFixed(0)}`;
        }
        else if (props.mainData.value_y === null) {
            valueText = `0%`;
        }
        else if (Number(props.mainData.value_y) <= 1 && Number(props.mainData.value_y) >= -1) {
            valueText = `${(Number(props.mainData.value_y) * 100).toFixed(1)}%`;
        }
        return valueText;
    };

    const getTrendDataValue = (): string => {
        var valueText: string = '';
        if (props.trendData.value_y === 0 || props.trendData.value_y === null) {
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




// import React from 'react';
// import styles from './product-kpi.module.scss';
// import { IOverviewFunctionElement } from '../../../../pages/steeringCockpit/overview/overview';
// // import { ReactComponent as BigArrowUpIcon } from './../../../../assets/icons-categories/steering-cockpit/overview/chart-arrow-up.svg';
// // import { ReactComponent as BigArrowDownIcon } from './../../../../assets/icons-categories/steering-cockpit/overview/chart-arrow-down.svg';
// import { ReactComponent as ArrowUpRightIcon } from './../../../../assets/icons-categories/steering-cockpit/overview/arrow-up-right.svg';
// import { ReactComponent as ArrowDownRightIcon } from './../../../../assets/icons-categories/steering-cockpit/overview/arrow-down-right.svg';
// import { ReactComponent as ChartOneIcon } from './../../../../assets/icons-categories/steering-cockpit/overview/chart-1.svg';
// import { ReactComponent as BoxIcon } from './../../../../assets/icons-categories/steering-cockpit/overview/package-box.svg';
// import { ReactComponent as ChartPieIcon } from './../../../../assets/icons-categories/steering-cockpit/overview/chart-pie-1.svg';
// import { ReactComponent as EarningsIcon } from './../../../../assets/icons-categories/steering-cockpit/overview/earnings.svg';

// interface IProductKpiProps {
//     name: string;
//     mainData: IOverviewFunctionElement;
//     trendData: IOverviewFunctionElement;
// }

// export const ProductKpi: React.FC<IProductKpiProps> = (props) => {

//     const getCardIcon = (): JSX.Element => {
//         if (props.name === 'Quantity') {
//             return (
//                 <BoxIcon/>
//             );
//         }
//         else if (props.name === 'Margin') {
//             return (
//                 <ChartPieIcon/>
//             );
//         }
//         else if (props.name === 'Market Share') {
//             return (
//                 <EarningsIcon/>
//             );
//         }
//         else {
//             return (
//                 <ChartOneIcon/>
//             );
//         }
//     };

//     // const getTrendBigIcon = (): JSX.Element => {
//     //     if (Number(props.trendData.value_y) >= 0) {
//     //         return (
//     //             <BigArrowUpIcon/>
//     //         );
//     //     }
//     //     else {
//     //         return (
//     //             <BigArrowDownIcon/>
//     //         );
//     //     }
//     // };

//     const getTrendSmallIcon = (): JSX.Element => {
//         if (Number(props.trendData.value_y) > 0) {
//             return (
//                 <ArrowUpRightIcon/>
//             );
//         }
//         else if (Number(props.trendData.value_y) < 0) {
//             return (
//                 <ArrowDownRightIcon/>
//             );
//         }
//         else {
//             return (
//                 <></>
//             );
//         }
//     };

//     const getMainDataValue = (): string => {
//         var valueText: string = '';
//         if (Number(props.mainData.value_y) > 1) {
//             var valueNumber: string = '';
//             if (Number(props.mainData.value_y) > 1000000) {
//                 valueNumber = (Number(props.mainData.value_y) / 1000000).toFixed(0);
//                 valueText = `${valueNumber} M`;
//             }
//             else if (Number(props.mainData.value_y) > 1000) {
//                 valueNumber = (Number(props.mainData.value_y) / 1000).toFixed(0);
//                 valueText = `${valueNumber} Th`;
//             }
//             else {
//                 valueText = `${props.mainData.value_y}`;
//             }
//         }
//         else if (props.mainData.value_y === null) {
//             valueText = `0%`;
//         }
//         else if (Number(props.mainData.value_y) <= 1 && Number(props.mainData.value_y) >= -1) {
//             valueText = `${(Number(props.mainData.value_y) * 100).toFixed(1)}%`;
//         }
//         return valueText;
//     };

//     const getTrendDataValue = (): string => {
//         var valueText: string = '';
//         if (Number(props.trendData.value_y) === 0 || props.trendData.value_y === null) {
//             valueText = '0%';
//         }
//         else if (Number(props.trendData.value_y) > 0) {
//             valueText = `+${(Number(props.trendData.value_y) * 100).toFixed(1)}%`;
//         }
//         else {
//             valueText = `${(Number(props.trendData.value_y) * 100).toFixed(1)}%`;
//         }
//         return valueText;
//     };

//     return (
//         <div className={styles.kpiCard}>
//             <div className={styles.oneRow}>
//                 <div className={styles.nameRow}>
//                     <div className={styles.beforePart}>
//                         <div className={styles.cardIcon}>
//                             {getCardIcon()}
//                         </div>
//                         <div className={styles.name}>{props.name}</div>
//                     </div>
//                     <div className={styles.afterPart}>
//                         {/* <div className={styles.trendIcon}>{getTrendBigIcon()}</div> */}
//                     </div>
//                 </div>
//                 <div className={styles.infoRow}>
//                     <div className={styles.infoText}>{getMainDataValue()}</div>
//                 </div>
//             </div>
//             <div className={styles.twoRow}>
//                 <div className={styles.beforePart}>
//                     <div className={styles.perCentText}>{getTrendDataValue()}</div>
//                     <div className={styles.trendArrowIcon}>{getTrendSmallIcon()}</div>
//                 </div>
//                 <div className={styles.afterPart}>
//                     <div className={styles.trendText}>Trend</div>
//                 </div>
//             </div>
//         </div>
//     );
// };