import React, { useMemo } from 'react';
import styles from './kpiComplexity.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { KpiComplexityCard } from './components/kpi-complexity-card/kpiComplexityCard';
import ChartOneIcon from '../../../../assets/overview/chart-1.svg?react';
import MaterialsIcon from '../../../../assets/overview/materal-24-icon.svg?react';
import CustomersIcon from '../../../../assets/overview/customers-24-icon.svg?react';
import SuppliersIcon from '../../../../assets/overview/suppliers-24-icon.svg?react';

interface IKpiComplexityProps {
    data: IOverviewFunctionElement[];
}

interface IProductKPIType {
    mainData: IOverviewFunctionElement | undefined;
    trendData: IOverviewFunctionElement | undefined;
}

// Centralized configuration for complexity KPI categories and their metadata
export const COMPLEXITY_CATEGORIES_CONFIG = {
    'Products': {
        icon: ChartOneIcon,
        displayName: 'Products'
    },
    'Customers': {
        icon: CustomersIcon,
        displayName: 'Customers'
    },
    'Materials': {
        icon: MaterialsIcon,
        displayName: 'Materials'
    },
    'Suppliers': {
        icon: SuppliersIcon,
        displayName: 'Suppliers'
    }
} as const;

// Extract predefined categories from config
export const PREDEFINED_COMPLEXITY_CATEGORIES = Object.keys(COMPLEXITY_CATEGORIES_CONFIG) as Array<keyof typeof COMPLEXITY_CATEGORIES_CONFIG>;

export const KpiComplexity: React.FC<IKpiComplexityProps> = ({ data }) => {
    // Memoized categories data processing
    const categoriesData = useMemo(() => {
        const newCategoriesData = new Map<string, IProductKPIType>();
        
        // Initialize with predefined categories
        PREDEFINED_COMPLEXITY_CATEGORIES.forEach(category => {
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
            <KpiComplexityCard
                key={name}
                name={name}
                mainData={element.mainData}
                trendData={element.trendData}
            />
        ));
    }, [categoriesData]);

    return (
        <div className={styles['section-container']}>
            <div className={styles['kpi-container']}>
                {productKPICards}
            </div>
        </div>
    );
};