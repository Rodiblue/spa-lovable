import React from 'react';
import styles from './portfolio-development.module.scss';
import { IOverviewFunctionElement } from '../../../pages/steeringCockpit/overview/overview';
import { StatisticsChart } from './components/chart/chart';
import { ChartButton } from './components/chart-button/chart-button';
import { SelectBox } from '../components/select-box/select-box';

interface IPortfolioDevelopmentProps {
    data: IOverviewFunctionElement[];
    // selectedFamily: string;
}

export interface IChartInfo {
    chartData: {value: number; name: number;}[];
    isVisible: boolean;
    chartName: string;
    index: number;
    color: string;
}

export const PortfolioDevelopment: React.FC<IPortfolioDevelopmentProps> = (props) => {
    const colorsList: string[] = ['#7C3AED', '#0ED9A9', '#326DAB', '#EFE14D'];
    // STATE
    const [categoriesData, setCategoriesData] = React.useState<Map<string, IChartInfo>>(new Map());
    const [selectedSubclass, setSelectedSubclass] = React.useState<string>('');
    const [subclassList, setSubclassList] = React.useState<string[]>([]);

    const changeSelectedSubclass = (selected_subclass: string) => {
        setSelectedSubclass(selected_subclass);
        const filteringDataBySubclass: IOverviewFunctionElement[] = [];
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (selected_subclass === element.subclass) {
                filteringDataBySubclass.push(element);
            }
        });
        const newCategoriesData: Map<string, IChartInfo> = new Map();
        var createdElementsAmount: number = 0;
        filteringDataBySubclass.forEach((element: IOverviewFunctionElement) => {
            if (!newCategoriesData.has(element.category)) {
                newCategoriesData.set(element.category, {chartData: [], isVisible: true, chartName: element.category, index: createdElementsAmount, color: colorsList[createdElementsAmount]});
                createdElementsAmount = createdElementsAmount + 1;
            }
            newCategoriesData.get(element.category)!.chartData.push({value: Number(element.value_y), name: Number(element.value_x)});
        });
        setCategoriesData(newCategoriesData);
    };

    const changeChartVisibility = (chart_name: string) => {
        const newCategoriesData: Map<string, IChartInfo> = new Map();
        categoriesData.forEach((element: IChartInfo, key: string) => {
            if (key === chart_name) {
                element.isVisible = !element.isVisible;
            }
            newCategoriesData.set(key, element);
        });
        setCategoriesData(newCategoriesData);
    };

    const getChartButtons = (): JSX.Element[] => {
        const chartButtonComponents: JSX.Element[] = [];
        var index: number = 0;
        categoriesData.forEach((element: IChartInfo, key: string) => {
            chartButtonComponents.push(
                <ChartButton
                    key={index}
                    data={element}
                    changeChartVisibility={changeChartVisibility}
                />
            )
            index = index + 1;
        });
        return chartButtonComponents;
    };

    const getCharts = (): JSX.Element[] => {
        const chartComponents: JSX.Element[] = [];
        var index: number = 0;
        categoriesData.forEach((element: IChartInfo, key: string) => {
            if (element.isVisible) {
                chartComponents.push(
                    <StatisticsChart
                        key={index}
                        data={element}
                    />
                )
                index = index + 1;
            }
        });
        return chartComponents;
    };

    React.useEffect(() => {
        var newSelectedSubclass: string = '';
        const newSubclassList: Set<string> = new Set();
        props.data.forEach((element: IOverviewFunctionElement) => {
            newSubclassList.add(element.subclass);
            newSelectedSubclass = element.subclass;
        });
        if (selectedSubclass !== '') {
            if (newSubclassList.has(selectedSubclass)) {
                newSelectedSubclass = selectedSubclass;
            }
        }
        setSubclassList(Array.from(newSubclassList));
        changeSelectedSubclass(newSelectedSubclass);
    }, [props.data]);
    
    return (
        <div className={styles.portfolioDevelopment}>
            <div className={styles.header}>Statistics</div>
            <div className={styles.content}>
                <div className={styles.contentContainer}>
                    <div className={styles.filteringRow}>
                        <SelectBox
                            data={subclassList}
                            selectedElement={selectedSubclass}
                            onSelectionChanged={changeSelectedSubclass}
                        />
                        <div className={styles.chartButtonsContainer}>
                            {getChartButtons()}
                        </div>
                    </div>
                    <div className={styles.chartsContainer}>
                        {getCharts()}
                    </div>
                </div>
            </div>
        </div>
    );
};