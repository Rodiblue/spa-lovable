import React from 'react';
import styles from './kpi-performance.module.scss';
import { ProductKpi } from './product-kpi/product-kpi';
import { IOverviewFunctionElement } from '../../../pages/steeringCockpit/overview/overview';
// import ProductKpi from './product-kpi/product-kpi';

interface IKpiPerformanceProps {
    data: IOverviewFunctionElement[];
}

interface IProductKPIType {
    mainData: IOverviewFunctionElement | undefined;
    trendData: IOverviewFunctionElement | undefined;
}

export const KpiPerformance: React.FC<IKpiPerformanceProps> = (props) => {
    // STATE
    const [categoriesData, setCategoriesData] = React.useState<Map<string, IProductKPIType>>(new Map());

    const getProductKPICards = (): JSX.Element[] => {
        const productKPICardsComponents: JSX.Element[] = [];
        var index: number = 0;
        categoriesData.forEach((element: IProductKPIType, name: string) => {
            productKPICardsComponents.push(
                <ProductKpi
                    key={index}
                    name={name}
                    mainData={element.mainData!}
                    trendData={element.trendData!}
                />
            )
            index = index + 1;
        });
        return productKPICardsComponents;
    };

    React.useEffect(() => {
        const newCategoriesData: Map<string, IProductKPIType> = new Map([
            ['Revenue', {mainData: undefined, trendData: undefined}],
            ['Sales Quantity', {mainData: undefined, trendData: undefined}],
            ['Margin', {mainData: undefined, trendData: undefined}],
            ['Market Share', {mainData: undefined, trendData: undefined}],
            ['Market Growth', {mainData: undefined, trendData: undefined}]
        ]);
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (newCategoriesData.has(element.category)) {
                if (element.value_x === 'main') {
                    newCategoriesData.get(element.category)!.mainData = element;
                }
                else {
                    newCategoriesData.get(element.category)!.trendData = element;
                }
            }
            else {
                newCategoriesData.set(element.category, {mainData: undefined, trendData: undefined});
                if (element.value_x === 'main') {
                    newCategoriesData.get(element.category)!.mainData = element;
                }
                else {
                    newCategoriesData.get(element.category)!.trendData = element;
                }
            }
        });
        setCategoriesData(newCategoriesData);
    }, [props.data]);

    return (
        <div className={styles['section-container']}>
            <h2 className={styles['section-title']}>Product KPIs</h2>
            <div className={styles['kpi-container']}>
                {getProductKPICards()}
            </div>
        </div>
    );
};