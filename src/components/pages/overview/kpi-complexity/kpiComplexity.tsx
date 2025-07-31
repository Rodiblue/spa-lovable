import React, { useMemo } from 'react';
import styles from './kpiComplexity.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { KpiComplexityCard } from './components/kpi-complexity-card/kpiComplexityCard';

interface IKpiComplexityProps {
    data: IOverviewFunctionElement[];
}

interface IProductKPIType {
    mainData: IOverviewFunctionElement | undefined;
    trendData: IOverviewFunctionElement | undefined;
}

// Predefined categories for better consistency
const PREDEFINED_CATEGORIES = ['Products', 'Customers', 'Materials', 'Suppliers'] as const;

export const KpiComplexity: React.FC<IKpiComplexityProps> = ({ data }) => {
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