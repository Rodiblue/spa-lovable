import React, { useMemo } from 'react';
import styles from './productKpi.module.scss';
import { IOverviewFunctionElement } from '../../../../../pages/overview/overview';
import ArrowUpRightIcon from '../../../../../assets/overview/arrow-up-right.svg?react';
import ArrowDownRightIcon from '../../../../../assets/overview/arrow-down-right.svg?react';
import ChartOneIcon from '../../../../../assets/overview/chart-1.svg?react';
import BoxIcon from '../../../../../assets/overview/package-box.svg?react';
import ChartPieIcon from '../../../../../assets/overview/chart-pie-1.svg?react';
import EarningsIcon from '../../../../../assets/overview/earnings.svg?react';

interface IProductKpiProps {
    name: string;
    mainData: IOverviewFunctionElement | undefined;
    trendData: IOverviewFunctionElement | undefined;
}

// Icon mapping for better maintainability
const ICON_MAP = {
    'Sales Quantity': BoxIcon,
    'Margin': ChartPieIcon,
    'Market Share': EarningsIcon,
    'Revenue': ChartOneIcon,
    'Market Growth': ChartOneIcon,
} as const;

export const ProductKpi: React.FC<IProductKpiProps> = ({ 
    name, 
    mainData, 
    trendData 
}) => {
    // Memoized card icon
    const CardIcon = useMemo(() => {
        return ICON_MAP[name as keyof typeof ICON_MAP] || ChartOneIcon;
    }, [name]);

    // Memoized trend icon
    const trendIcon = useMemo(() => {
        if (!trendData) return null;
        
        const trendValue = Number(trendData.value_y);
        if (trendValue > 0) {
            return <ArrowUpRightIcon />;
        } else if (trendValue < 0) {
            return <ArrowDownRightIcon />;
        }
        return null;
    }, [trendData]);

    // Memoized main data value
    const mainDataValue = useMemo(() => {
        if (!mainData) return 'N/A';
        
        if (name === 'Revenue' || name === 'Sales Quantity' || name === 'Margin') {
            return `${mainData.value_y.toFixed(0)}`;
        } else if (mainData.value_y === null) {
            return '0%';
        } else if (Number(mainData.value_y) <= 1 && Number(mainData.value_y) >= -1) {
            return `${(Number(mainData.value_y) * 100).toFixed(1)}%`;
        }
        return `${mainData.value_y}`;
    }, [mainData, name]);

    // Memoized trend data value
    const trendDataValue = useMemo(() => {
        if (!trendData) return 'N/A';
        
        if (trendData.value_y === 0 || trendData.value_y === null) {
            return '0%';
        } else if (Number(trendData.value_y) > 0) {
            return `+${(Number(trendData.value_y) * 100).toFixed(1)}%`;
        } else {
            return `${(Number(trendData.value_y) * 100).toFixed(1)}%`;
        }
    }, [trendData]);

    // Don't render if no data is available
    if (!mainData && !trendData) {
        return null;
    }

    return (
        <div className={styles['kpi-card']}>
            <div className={styles['one-row']}>
                <div className={styles['name-row']}>
                    <div className={styles['before-part']}>
                        <div className={styles['card-icon']}>
                            <CardIcon />
                        </div>
                        <div className={styles.name}>{name}</div>
                    </div>
                </div>
                <div className={styles['info-row']}>
                    <div className={styles['info-text']}>{mainDataValue}</div>
                </div>
            </div>
            <div className={styles['two-row']}>
                <div className={styles['before-part']}>
                    <div className={styles['percent-text']}>{trendDataValue}</div>
                    <div className={styles['trend-arrow-icon']}>{trendIcon}</div>
                </div>
                <div className={styles['after-part']}>
                    <div className={styles['trend-text']}>Trend</div>
                </div>
            </div>
        </div>
    );
};