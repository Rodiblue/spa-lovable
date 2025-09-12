import React, { useCallback, useMemo, useEffect } from 'react';
import styles from './portfolioDevelopment.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { StatisticsChart } from './components/chart/chart';
import { ChartButton } from './components/chart-button/chartButton';
import { SelectBox } from '../select-box/selectBox';

interface IPortfolioDevelopmentProps {
    data: IOverviewFunctionElement[];
}

export interface IChartInfo {
    chartData: { value: number; name: number; }[];
    isVisible: boolean;
    chartName: string;
    index: number;
    color: string;
}

const COLORS_LIST: readonly string[] = ['#7C3AED', '#0ED9A9', '#326DAB', '#EFE14D'] as const;

export const PortfolioDevelopment: React.FC<IPortfolioDevelopmentProps> = (props) => {
    // STATE
    const [categoriesData, setCategoriesData] = React.useState<Map<string, IChartInfo>>(new Map());
    const [selectedSubclass, setSelectedSubclass] = React.useState<string>('');
    const [subclassList, setSubclassList] = React.useState<string[]>([]);

    // Memoize subclass list to prevent unnecessary recalculations
    const memoizedSubclassList = useMemo(() => {
        const subclasses = new Set<string>();
        props.data.forEach((element: IOverviewFunctionElement) => {
            subclasses.add(element.subclass);
        });
        return Array.from(subclasses);
    }, [props.data]);

    // Memoize default selected subclass
    const defaultSelectedSubclass = useMemo(() => {
        return props.data.length > 0 ? props.data[0].subclass : '';
    }, [props.data]);

    const changeSelectedSubclass = useCallback((selectedSubclass: string) => {
        setSelectedSubclass(selectedSubclass);
        
        const filteringDataBySubclass = props.data.filter(
            (element: IOverviewFunctionElement) => selectedSubclass === element.subclass
        );
        
        const newCategoriesData = new Map<string, IChartInfo>();
        let createdElementsAmount = 0;
        
        filteringDataBySubclass.forEach((element: IOverviewFunctionElement) => {
            if (!newCategoriesData.has(element.category)) {
                newCategoriesData.set(element.category, {
                    chartData: [],
                    isVisible: true,
                    chartName: element.category,
                    index: createdElementsAmount,
                    color: COLORS_LIST[createdElementsAmount % COLORS_LIST.length]
                });
                createdElementsAmount++;
            }
            
            const categoryData = newCategoriesData.get(element.category)!;
            categoryData.chartData.push({
                value: Number(element.value_y),
                name: Number(element.value_x)
            });
        });
        
        setCategoriesData(newCategoriesData);
    }, [props.data]);

    const changeChartVisibility = useCallback((chartName: string) => {
        setCategoriesData(prevCategoriesData => {
            const newCategoriesData = new Map(prevCategoriesData);
            const chartInfo = newCategoriesData.get(chartName);
            if (chartInfo) {
                newCategoriesData.set(chartName, {
                    ...chartInfo,
                    isVisible: !chartInfo.isVisible
                });
            }
            return newCategoriesData;
        });
    }, []);

    const getChartButtons = useCallback((): JSX.Element[] => {
        return Array.from(categoriesData.entries()).map(([key, element]) => (
            <ChartButton
                key={key}
                data={element}
                changeChartVisibility={changeChartVisibility}
            />
        ));
    }, [categoriesData, changeChartVisibility]);

    const getCharts = useCallback((): JSX.Element[] => {
        return Array.from(categoriesData.entries())
            .filter(([_, element]) => element.isVisible)
            .map(([key, element]) => (
                <StatisticsChart
                    key={key}
                    data={element}
                />
            ));
    }, [categoriesData]);

    // Initialize component data
    useEffect(() => {
        const newSelectedSubclass = selectedSubclass !== '' && memoizedSubclassList.includes(selectedSubclass)
            ? selectedSubclass
            : defaultSelectedSubclass;

        setSubclassList(memoizedSubclassList);
        
        if (newSelectedSubclass) {
            changeSelectedSubclass(newSelectedSubclass);
        }
    }, [props.data, selectedSubclass, memoizedSubclassList, defaultSelectedSubclass, changeSelectedSubclass]);
    
    return (
        <div className={styles['portfolio-development']}>
            <div className={styles['header']}>Statistics</div>
            <div className={styles['content']}>
                <div className={styles['content-container']}>
                    <div className={styles['filtering-row']}>
                        <SelectBox
                            data={subclassList}
                            selectedElement={selectedSubclass}
                            onSelectionChanged={changeSelectedSubclass}
                        />
                        <div className={styles['chart-buttons-container']}>
                            {getChartButtons()}
                        </div>
                    </div>
                    <div className={styles['charts-container']}>
                        {getCharts()}
                    </div>
                </div>
            </div>
        </div>
    );
};