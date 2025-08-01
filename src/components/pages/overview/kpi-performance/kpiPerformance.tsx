import React, { useMemo } from 'react';
import styles from './kpiPerformance.module.scss';
import { ProductKpi } from './product-kpi/productKpi';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import ChartOneIcon from '../../../../assets/overview/chart-1.svg?react';
import BoxIcon from '../../../../assets/overview/package-box.svg?react';
import ChartPieIcon from '../../../../assets/overview/chart-pie-1.svg?react';
import EarningsIcon from '../../../../assets/overview/earnings.svg?react';

interface IKpiPerformanceProps {
    data: IOverviewFunctionElement[];
}

interface IProductKPIType {
    mainData: IOverviewFunctionElement | undefined;
    trendData: IOverviewFunctionElement | undefined;
}

// Centralized configuration for KPI categories and their metadata
export const KPI_CATEGORIES_CONFIG = {
    'Revenue': {
        icon: ChartOneIcon,
        displayName: 'Revenue'
    },
    'Sales Quantity': {
        icon: BoxIcon,
        displayName: 'Sales Quantity'
    },
    'Margin': {
        icon: ChartPieIcon,
        displayName: 'Margin'
    },
    'Market Share': {
        icon: EarningsIcon,
        displayName: 'Market Share'
    },
    'Market Growth': {
        icon: ChartOneIcon,
        displayName: 'Market Growth'
    }
} as const;

// Extract predefined categories from config
export const PREDEFINED_CATEGORIES = Object.keys(KPI_CATEGORIES_CONFIG) as Array<keyof typeof KPI_CATEGORIES_CONFIG>;

export const KpiPerformance: React.FC<IKpiPerformanceProps> = ({ data }) => {
    // Memoized categories data processing
    const categoriesData = useMemo(() => {
        const newCategoriesData = new Map<string, IProductKPIType>();
        
        // Initialize with predefined categories
        PREDEFINED_CATEGORIES.forEach(category => {
            newCategoriesData.set(category, { mainData: undefined, trendData: undefined });
        });

        // Process data and categorize
        data.forEach((element: IOverviewFunctionElement) => {
            const category = element.category;
            const existingData = newCategoriesData.get(category) || { 
                mainData: undefined, 
                trendData: undefined 
            };

            if (element.value_x === 'main') {
                existingData.mainData = element;
            } else {
                existingData.trendData = element;
            }

            newCategoriesData.set(category, existingData);
        });

        return newCategoriesData;
    }, [data]);

    // Memoized product KPI cards generation
    const productKPICards = useMemo(() => {
        return Array.from(categoriesData.entries()).map(([name, element]) => (
            <ProductKpi
                key={name}
                name={name}
                mainData={element.mainData}
                trendData={element.trendData}
            />
        ));
    }, [categoriesData]);

    return (
        <div className={styles['section-container']}>
            <h2 className={styles['section-title']}>Product KPIs</h2>
            <div className={styles['kpi-container']}>
                {productKPICards}
            </div>
        </div>
    );
};