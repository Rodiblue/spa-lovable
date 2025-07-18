import React from 'react';
import styles from './regions.module.scss';
import { IOverviewFunctionElement } from '../../../pages/steeringCockpit/overview/overview';
import { RegionPieChart } from './components/pie-chart/pie-chart';
import { SelectBox } from '../components/select-box/select-box';

interface IRegionsProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
}

export const Regions: React.FC<IRegionsProps> = (props) => {
    const colors: string[] = ['#0ED9A9', '#E4DAF8', '#78CBB2', '#E8F4FA', '#EFE14D'];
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
                newPieChartData.get(element.value_x)?.push({name: element.family, value: Number(element.value_y), color: supportingData.familyColors.get(element.family)!});
            }
        });
        const newFilteringPieChartData: Map<string, {name: string; value: number; color: string;}[]> = new Map();
        newPieChartData.forEach((element: {name: string; value: number; color: string;}[], key: string) => {
            if (element.length !== 0) {
                newFilteringPieChartData.set(key, element);
            }
        });
        console.log(newFilteringPieChartData)
        setPieChartData(newFilteringPieChartData);
    };

    React.useEffect(() => {
        var newSelectedCategory: string = '';
        const newCategories: Set<string> = new Set();
        var colorIndex: number = 0;
        const familyColors: Map<string, string> = new Map();
        // getting categories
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