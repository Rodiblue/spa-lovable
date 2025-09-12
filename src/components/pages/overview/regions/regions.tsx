import React from 'react';
import styles from './regions.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { RegionPieChart } from './components/pie-chart/pieChart';
import { SelectBox } from '../select-box/selectBox';

// Types and interfaces
interface PieChartDataItem {
    name: string;
    value: number;
    color: string;
}

interface IRegionsProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
}

// Constants
const CHART_COLORS: string[] = [
    "#00C49F", "#339989", "#4FD1C5", "#8DD6C2", "#A2DECB", "#B3E9DD", 
    "#57D3B5", "#A1E3DA", "#84C0C6", "#B6DEE3", "#70A6E5", "#3793D4", 
    "#78B7EB", "#A2CFFE", "#9D9FE4", "#6F6CD0", "#B3A9FF", "#D1BBF5", 
    "#E78FB3", "#FF91A4", "#F29393", "#EE6666", "#FFAC81", "#FFA25F", 
    "#FFD97D", "#E8D07A", "#D3D985", "#B5C48C", "#A1E887", "#7EC37D", 
    "#77DD77", "#97F794", "#B0EBB4", "#CCF6D8", "red"
];

const REGIONS: string[] = [
    'North America', 'Europe', 'Asia', 'South America', 
    'Africa', 'Oceania', 'Unknown'
];

const MAX_VISIBLE_ITEMS = 5;
const OTHER_COLOR = '#999999';

export const Regions: React.FC<IRegionsProps> = ({ data, selectedFamily }) => {
    // State
    const [pieChartData, setPieChartData] = React.useState<Map<string, PieChartDataItem[]>>(new Map());
    const [supportingData] = React.useState<{ familyColors: Map<string, string> }>({ familyColors: new Map() });
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');
    const [categoriesList, setCategoriesList] = React.useState<string[]>([]);
    const lastProcessedDataRef = React.useRef<string>('');

    // Helper functions
    const createDataHash = (data: IOverviewFunctionElement[]): string => {
        return JSON.stringify(data.map(item => `${item.category}-${item.family}-${item.value_x}-${item.value_y}`));
    };

    const aggregateFamilyData = (data: IOverviewFunctionElement[], category: string): Map<string, Map<string, number>> => {
        const familyAggregationMap = new Map<string, Map<string, number>>();
        
        data.forEach((element) => {
            if (element.category === category) {
                const region = element.value_x;
                const family = element.family;
                const value = Number(element.value_y);
                
                if (!familyAggregationMap.has(region)) {
                    familyAggregationMap.set(region, new Map());
                }
                
                const regionMap = familyAggregationMap.get(region)!;
                const currentValue = regionMap.get(family) || 0;
                regionMap.set(family, currentValue + value);
            }
        });
        
        return familyAggregationMap;
    };

    const convertToPieChartFormat = (familyAggregationMap: Map<string, Map<string, number>>): Map<string, PieChartDataItem[]> => {
        const pieChartData = new Map<string, PieChartDataItem[]>();
        
        // Process regions in the predefined order to maintain consistent ordering
        REGIONS.forEach(region => {
            if (familyAggregationMap.has(region)) {
                const familyMap = familyAggregationMap.get(region)!;
                const regionData: PieChartDataItem[] = [];
                familyMap.forEach((value, family) => {
                    regionData.push({ name: family, value, color: '' });
                });
                pieChartData.set(region, regionData);
            }
        });
        
        return pieChartData;
    };

    const removeEmptyRegions = (data: Map<string, PieChartDataItem[]>): Map<string, PieChartDataItem[]> => {
        const filteredData = new Map<string, PieChartDataItem[]>();
        data.forEach((element, key) => {
            if (element.length > 0) {
                filteredData.set(key, element);
            }
        });
        return filteredData;
    };

    const sortByValueDescending = (data: PieChartDataItem[]): PieChartDataItem[] => {
        return [...data].sort((a, b) => b.value - a.value);
    };

    const calculatePercentages = (data: PieChartDataItem[]): PieChartDataItem[] => {
        const total = data.reduce((sum, item) => sum + item.value, 0);
        if (total === 0) return data;
        
        return data.map(item => ({
            ...item,
            value: item.value / total
        }));
    };

    const assignColorsAndLimitItems = (
        data: PieChartDataItem[], 
        familyColors: Map<string, string>
    ): PieChartDataItem[] => {
        const sortedData = sortByValueDescending(data);
        const result: PieChartDataItem[] = [];
        
        if (sortedData.length < 6) {
            // Show all items if less than 6
            sortedData.forEach((item) => {
                if (!familyColors.has(item.name)) {
                    familyColors.set(item.name, CHART_COLORS[familyColors.size]);
                }
                result.push({
                    ...item,
                    color: familyColors.get(item.name)!
                });
            });
        } else {
            // Show top 5 and group the rest as "Other"
            let otherValue = 0;
            
            sortedData.forEach((item, index) => {
                if (index < MAX_VISIBLE_ITEMS) {
                    if (!familyColors.has(item.name)) {
                        familyColors.set(item.name, CHART_COLORS[familyColors.size]);
                    }
                    result.push({
                        ...item,
                        color: familyColors.get(item.name)!
                    });
                } else {
                    otherValue += item.value;
                }
            });
            
            // Add "Other" category if there are additional items
            if (otherValue > 0) {
                familyColors.set('Other', OTHER_COLOR);
                result.push({ name: 'Other', value: otherValue, color: OTHER_COLOR });
            }
        }
        
        // Calculate percentages for the final result
        return calculatePercentages(result);
    };

    const processPieChartData = (data: Map<string, PieChartDataItem[]>): Map<string, PieChartDataItem[]> => {
        const familyColors = new Map<string, string>();
        const processedData = new Map<string, PieChartDataItem[]>();
        
        data.forEach((element, key) => {
            const processedElement = assignColorsAndLimitItems(element, familyColors);
            processedData.set(key, processedElement);
        });
        
        // Ensure "Other" color is set correctly
        if (familyColors.has('Other')) {
            familyColors.delete('Other');
            familyColors.set('Other', OTHER_COLOR);
        }
        
        supportingData.familyColors = familyColors;
        return processedData;
    };

    const getPieChartsComponents = (): JSX.Element[] => {
        return Array.from(pieChartData.entries()).map(([key, element]) => (
            <RegionPieChart
                key={key}
                data={element}
                chartName={key}
            />
        ));
    };

    const onCategoryChange = (selected_category: string) => {
        setSelectedCategory(selected_category);
        
        // Aggregate family data by region
        const familyAggregationMap = aggregateFamilyData(data, selected_category);
        
        // Convert to pie chart format
        const pieChartFormatData = convertToPieChartFormat(familyAggregationMap);
        
        // Remove empty regions
        const filteredData = removeEmptyRegions(pieChartFormatData);
        
        // Process data (sort, assign colors, limit items)
        const processedData = processPieChartData(filteredData);
        
        setPieChartData(processedData);
    };

    const extractCategoriesAndColors = (data: IOverviewFunctionElement[]): { categories: string[], familyColors: Map<string, string> } => {
        const categories = new Set<string>();
        const familyColors = new Map<string, string>();
        let colorIndex = 0;
        
        data.forEach((element) => {
            categories.add(element.category);
            if (!familyColors.has(element.family)) {
                familyColors.set(element.family, CHART_COLORS[colorIndex]);
                colorIndex++;
            }
        });
        
        return {
            categories: Array.from(categories),
            familyColors
        };
    };

    const handleCategorySelection = (categories: string[]) => {
        if (categories.length > 0 && !selectedCategory) {
            onCategoryChange(categories[0]);
        } else if (selectedCategory && categories.includes(selectedCategory)) {
            onCategoryChange(selectedCategory);
        } else if (categories.length > 0) {
            onCategoryChange(categories[0]);
        }
    };

    React.useEffect(() => {
        const dataHash = createDataHash(data);
        
        if (dataHash === lastProcessedDataRef.current) {
            return;
        }
        
        lastProcessedDataRef.current = dataHash;
        
        const { categories, familyColors } = extractCategoriesAndColors(data);
        setCategoriesList(categories);
        supportingData.familyColors = familyColors;
        
        handleCategorySelection(categories);
    }, [data, selectedFamily]);

    return (
        <div className={styles['regions']}>
            <div className={styles['regions-header']}>Regions</div>
            <div className={styles['regions-content']}>
                <div className={styles['regions-content-container']}>
                    <div className={styles['regions-content-container-filtering-row']}>
                        <div className={styles['regions-content-container-filtering-row-before']}>
                            <SelectBox
                                data={categoriesList}
                                selectedElement={selectedCategory}
                                onSelectionChanged={onCategoryChange}
                            />
                        </div>
                        <div></div>
                    </div>
                    <div className={styles['regions-content-container-pie-charts']}>
                        {getPieChartsComponents()}
                    </div>
                </div>
            </div>
        </div>
    );
};