import React from 'react';
import styles from './kpi-complexity.module.scss';
import { IOverviewFunctionElement } from '../../../pages/steeringCockpit/overview/overview';
import { KpiComplexityCard } from './components/kpi-complexity-card/kpi-complexity-card';
// import ProductKpi from './product-kpi/product-kpi';

interface IKpiComplexityProps {
    data: IOverviewFunctionElement[];
}

interface IProductKPIType {
    mainData: IOverviewFunctionElement | undefined;
    trendData: IOverviewFunctionElement | undefined;
}

export const KpiComplexity: React.FC<IKpiComplexityProps> = (props) => {
    // STATE
    const [categoriesData, setCategoriesData] = React.useState<Map<string, IProductKPIType>>(new Map());

    const getProductKPICards = (): JSX.Element[] => {
        const productKPICardsComponents: JSX.Element[] = [];
        var index: number = 0;
        categoriesData.forEach((element: IProductKPIType, name: string) => {
            productKPICardsComponents.push(
                <KpiComplexityCard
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
            ['Products', {mainData: undefined, trendData: undefined}],
            ['Customers', {mainData: undefined, trendData: undefined}],
            ['Materials', {mainData: undefined, trendData: undefined}],
            ['Suppliers', {mainData: undefined, trendData: undefined}],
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
            <div className={styles['kpi-container']}>
                {getProductKPICards()}
            </div>
        </div>
    );
};