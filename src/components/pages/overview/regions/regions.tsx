import React from 'react';
import styles from './regions.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { RegionPieChart } from './components/pie-chart/pieChart';
import { SelectBox } from '../select-box/selectBox';

interface IRegionsProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
}

export const Regions: React.FC<IRegionsProps> = (props) => {
    const colors: string[] = ["#00C49F", "#339989", "#4FD1C5", "#8DD6C2", "#A2DECB", "#B3E9DD", "#57D3B5", "#A1E3DA", "#84C0C6", "#B6DEE3", "#70A6E5", "#3793D4", "#78B7EB", "#A2CFFE", "#9D9FE4", "#6F6CD0", "#B3A9FF", "#D1BBF5", "#E78FB3", "#FF91A4", "#F29393", "#EE6666", "#FFAC81", "#FFA25F", "#FFD97D", "#E8D07A", "#D3D985", "#B5C48C", "#A1E887", "#7EC37D", "#77DD77", "#97F794", "#B0EBB4", "#CCF6D8", "red"];
    // STATE
    const [pieChartData, setPieChartData] = React.useState<Map<string, {name: string; value: number; color: string;}[]>>(new Map());
    const [supportingData] = React.useState<{familyColors: Map<string, string>;}>({familyColors: new Map()});
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');
    const [categoriesList, setCategoriesList] = React.useState<string[]>([]);

    const getPieChartsComponents = (): JSX.Element[] => {
        const pieChartComponents: JSX.Element[] = [];
        var index: number = 0;
        pieChartData.forEach((element: {name: string; value: number; color: string;}[], key: string) => {
            pieChartComponents.push(
                <RegionPieChart
                    key={index}
                    data={element}
                    chartName={key}
                />
            );
            index = index + 1;
        });
        return pieChartComponents;
    };

    const onCategoryChange = (selected_category: string) => {
        setSelectedCategory(selected_category);
        var newPieChartData: Map<string, {name: string; value: number; color: string;}[]> = new Map(
            [
                ['North America', []],
                ['Europe', []],
                ['Asia', []],
                ['South America', []],
                ['Africa', []],
                ['Oceania', []],
                ['Unknown', []]
            ]
        );
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (element.category === selected_category) {
                if (!newPieChartData.has(element.value_x)) {
                    newPieChartData.set(element.value_x, []);
                }
                newPieChartData.get(element.value_x)?.push({name: element.family, value: Number(element.value_y), color: ''});
            }
        });
        const newFilteringPieChartData: Map<string, {name: string; value: number; color: string;}[]> = new Map();
        newPieChartData.forEach((element: {name: string; value: number; color: string;}[], key: string) => {
            if (element.length !== 0) {
                newFilteringPieChartData.set(key, element);
            }
        });
        const familyColors: Map<string, string> = new Map();
        const newFilteringPieChartDataLAST: Map<string, {name: string; value: number; color: string;}[]> = new Map();
        newFilteringPieChartData.forEach((element: {name: string; value: number; color: string;}[], key: string) => {
            const newElement: {name: string; value: number; color: string;}[] = [];
            for (let indexOne: number = 0; indexOne < element.length; ++indexOne) {
                for (let indexTwo: number = indexOne + 1; indexTwo < element.length - 1; ++indexTwo) {
                    if (element[indexOne].value < element[indexTwo].value) {
                        const elementThree: {name: string; value: number; color: string;} = element[indexOne];
                        element[indexOne] = element[indexTwo];
                        element[indexTwo] = elementThree;
                    }
                }
            }
            if (element.length < 6) {
                let index: number = 0;
                element.forEach((data: {name: string; value: number; color: string;}) => {
                    if (!familyColors.has(data.name)) {
                        familyColors.set(data.name, colors[familyColors.size]);
                    }
                    data.color = familyColors.get(data.name)!;
                    newElement.push(data);
                    index = index + 1;
                });
            }
            else {
                let index: number = 0;
                element.forEach((data: {name: string; value: number; color: string;}) => {
                    if (index < 5) {
                        if (!familyColors.has(data.name)) {
                            familyColors.set(data.name, colors[familyColors.size]);
                        }
                        data.color = familyColors.get(data.name)!;
                        newElement.push(data);
                    }
                    else if (index === 5) {
                        familyColors.set('Other', '#999999');
                        newElement.push({name: 'Other', value: data.value, color: '#999999'});
                    }
                    else {
                        newElement[2].value = newElement[2].value + data.value;
                    }
                    index = index + 1;
                });
            }
            newFilteringPieChartDataLAST.set(key, newElement);
        });
        if (familyColors.has('Other')) {
            familyColors.delete('Other');
            familyColors.set('Other', '#999999');
        }
        supportingData.familyColors = familyColors;
        setPieChartData(newFilteringPieChartDataLAST);
    };

    React.useEffect(() => {
        var newSelectedCategory: string = '';
        const newCategories: Set<string> = new Set();
        var colorIndex: number = 0;
        const familyColors: Map<string, string> = new Map();
        const familyData: Map<string, number> = new Map();
        // getting categories
        props.data.forEach((element: IOverviewFunctionElement) => {
            newCategories.add(element.category);
            newSelectedCategory = element.category;
            familyData.set(element.family, Number(element.value_y));
        });
        props.data.forEach((element: IOverviewFunctionElement) => {
            newCategories.add(element.category);
            newSelectedCategory = element.category;
            if (!familyColors.has(element.family)) {
                familyColors.set(element.family, colors[colorIndex]);
                colorIndex = colorIndex + 1;
            }
        });
        setCategoriesList(Array.from(newCategories));
        supportingData.familyColors = familyColors;
        onCategoryChange(newSelectedCategory);
    }, [props.data, props.selectedFamily]);

    return (
        <div className={styles.regions}>
            <div className={styles.header}>Regions</div>
            <div className={styles.content}>
                <div className={styles.contentContainer}>
                    <div className={styles.filteringRow}>
                        <div className={styles.beforePart}>
                            {/* <div className={styles.filterDropdown}>
                                <select>
                                    <option>Customers</option>
                                </select>
                            </div> */}
                            <SelectBox
                                data={categoriesList}
                                selectedElement={selectedCategory}
                                onSelectionChanged={onCategoryChange}
                            />
                        </div>
                        <div></div>
                    </div>
                    <div className={styles.pieChartsContainer}>
                        {getPieChartsComponents()}
                    </div>
                </div>
            </div>
        </div>
    );
};