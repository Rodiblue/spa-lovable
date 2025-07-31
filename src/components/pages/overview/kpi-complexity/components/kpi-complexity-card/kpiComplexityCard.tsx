import React, { useMemo } from 'react';
import styles from './kpiComplexityCard.module.scss';
import ArrowUpRightIcon from '../../../../../../assets/overview/arrow-up-right.svg?react';
import ArrowDownRightIcon from '../../../../../../assets/overview/arrow-down-right.svg?react';
import ChartOneIcon from '../../../../../../assets/overview/chart-1.svg?react';
import MaterialsIcon from '../../../../../../assets/overview/materal-24-icon.svg?react';
import CustomersIcon from '../../../../../../assets/overview/customers-24-icon.svg?react';
import SuppliersIcon from '../../../../../../assets/overview/suppliers-24-icon.svg?react';
import { IOverviewFunctionElement } from '../../../../../../pages/overview/overview';

interface IKpiComplexityCardProps {
    name: string;
    mainData: IOverviewFunctionElement | undefined;
    trendData: IOverviewFunctionElement | undefined;
}

// Icon mapping for better maintainability
const ICON_MAP = {
    Materials: MaterialsIcon,
    Customers: CustomersIcon,
    Suppliers: SuppliersIcon,
    Products: ChartOneIcon,
} as const;

export const KpiComplexityCard: React.FC<IKpiComplexityCardProps> = ({ 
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
        return `${mainData.value_y}`;
    }, [mainData]);

    // Memoized trend data value
    const trendDataValue = useMemo(() => {
        if (!trendData) return 'N/A';
        
        const trendValue = Number(trendData.value_y);
        if (trendValue === 0) {
            return '0%';
        } else if (trendValue > 0) {
            return `+${(trendValue * 100).toFixed(1)}%`;
        } else {
            return `${(trendValue * 100).toFixed(1)}%`;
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