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
    const lastProcessedDataRef = React.useRef<string>('');

    const getPieChartsComponents = (): JSX.Element[] => {
        const pieChartComponents: JSX.Element[] = [];
        pieChartData.forEach((element: {name: string; value: number; color: string;}[], key: string) => {
            pieChartComponents.push(
                <RegionPieChart
                    key={key}
                    data={element}
                    chartName={key}
                />
            );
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
        
        // Filter data by selected category and group by region, aggregating values for same families
        const familyAggregationMap = new Map<string, Map<string, number>>();
        
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (element.category === selected_category) {
                const region = element.value_x;
                const family = element.family;
                const value = Number(element.value_y);
                
                if (!familyAggregationMap.has(region)) {
                    familyAggregationMap.set(region, new Map());
                }
                
                const regionMap = familyAggregationMap.get(region)!;
                if (regionMap.has(family)) {
                    regionMap.set(family, regionMap.get(family)! + value);
                } else {
                    regionMap.set(family, value);
                }
            }
        });
        
        // Convert aggregated data to the expected format
        familyAggregationMap.forEach((familyMap, region) => {
            const regionData: {name: string; value: number; color: string;}[] = [];
            familyMap.forEach((value, family) => {
                regionData.push({name: family, value: value, color: ''});
            });
            newPieChartData.set(region, regionData);
        });
        
        // Remove empty regions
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
            
            // Sort by value in descending order (fix the sorting algorithm)
            for (let indexOne: number = 0; indexOne < element.length; ++indexOne) {
                for (let indexTwo: number = indexOne + 1; indexTwo < element.length; ++indexTwo) {
                    if (element[indexOne].value < element[indexTwo].value) {
                        const elementThree: {name: string; value: number; color: string;} = element[indexOne];
                        element[indexOne] = element[indexTwo];
                        element[indexTwo] = elementThree;
                    }
                }
            }
            
            if (element.length < 6) {
                // If less than 6 items, show all
                element.forEach((data: {name: string; value: number; color: string;}) => {
                    if (!familyColors.has(data.name)) {
                        familyColors.set(data.name, colors[familyColors.size]);
                    }
                    data.color = familyColors.get(data.name)!;
                    newElement.push(data);
                });
            }
            else {
                // If 6 or more items, show top 5 and group the rest as "Other"
                let otherValue: number = 0;
                element.forEach((data: {name: string; value: number; color: string;}, index: number) => {
                    if (index < 5) {
                        if (!familyColors.has(data.name)) {
                            familyColors.set(data.name, colors[familyColors.size]);
                        }
                        data.color = familyColors.get(data.name)!;
                        newElement.push(data);
                    }
                    else {
                        // Add to "Other" category
                        otherValue += data.value;
                    }
                });
                
                // Add "Other" category if there are additional items
                if (otherValue > 0) {
                    familyColors.set('Other', '#999999');
                    newElement.push({name: 'Other', value: otherValue, color: '#999999'});
                }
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
        // Create a hash of the current data to check if it has actually changed
        const dataHash = JSON.stringify(props.data.map(item => `${item.category}-${item.family}-${item.value_x}-${item.value_y}`));
        
        if (dataHash === lastProcessedDataRef.current) {
            return;
        }
        
        lastProcessedDataRef.current = dataHash;
        
        const newCategories: Set<string> = new Set();
        var colorIndex: number = 0;
        const familyColors: Map<string, string> = new Map();
        
        // Collect all categories and family colors in a single pass
        props.data.forEach((element: IOverviewFunctionElement) => {
            newCategories.add(element.category);
            if (!familyColors.has(element.family)) {
                familyColors.set(element.family, colors[colorIndex]);
                colorIndex = colorIndex + 1;
            }
        });
        
        const categoriesArray = Array.from(newCategories);
        setCategoriesList(categoriesArray);
        supportingData.familyColors = familyColors;
        
        // Set the first category as default if no category is currently selected
        if (categoriesArray.length > 0 && !selectedCategory) {
            onCategoryChange(categoriesArray[0]);
        } else if (selectedCategory && categoriesArray.includes(selectedCategory)) {
            // If current category is still valid, refresh the data
            onCategoryChange(selectedCategory);
        } else if (categoriesArray.length > 0) {
            // If current category is no longer valid, use the first available
            onCategoryChange(categoriesArray[0]);
        }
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