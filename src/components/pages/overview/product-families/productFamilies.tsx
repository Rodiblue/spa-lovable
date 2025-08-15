import React from 'react';
import styles from './productFamilies.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { Chart } from './components/chart/chart';
import SortArrowIcon from '../../../../assets/overview/arrow-sort-icon.svg?react';
import { SelectBox } from '../select-box/selectBox';

interface IProductFamiliesProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
    onFamilyChange: (selected_family: string) => void;
}


export const ProductFamilies: React.FC<IProductFamiliesProps> = (props) => {
    // STATE
    const [chartData, setChartData] = React.useState<IOverviewFunctionElement[]>([]);
    const [supportingData] = React.useState<{filteringData: IOverviewFunctionElement[];}>({filteringData: []});
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');
    const [categories, setCategories] = React.useState<string[]>([]);
    const [sortingType, setSortingType] = React.useState<string>('Value (High → Low)');
    const [sortingTypeList] = React.useState<string[]>(['Value (High → Low)', 'Value (Low → High )']); // , 'A → Z', 'Z → A'

    const onCategoryChange = (selected_category: string) => {
        setSelectedCategory(selected_category);
        var newFilteringData: IOverviewFunctionElement[] = [];
        if (selected_category !== '') {
            props.data.forEach((element: IOverviewFunctionElement) => {
                if (element.category === selected_category) {
                    newFilteringData.push(element);
                }
            });
        }
        else {
            newFilteringData = [];
        }
        
        // Remove duplicates based on _uuid or id
        const uniqueData = newFilteringData.filter((element, index, self) => 
            index === self.findIndex(e => 
                (e._uuid && e._uuid === element._uuid) || 
                (e.id && e.id === element.id) ||
                (e.family === element.family && e.category === element.category)
            )
        );
        
        supportingData.filteringData = uniqueData;
        // Don't call onSortTypeChange here to avoid chain reaction
        const newChartData: IOverviewFunctionElement[] = [...uniqueData];
        if (sortingType === 'Value (High → Low)') {
            for (var i: number = 0; i < newChartData.length; ++i) {
                for (var y: number = i; y < newChartData.length; ++y) {
                    if (newChartData[i].value_y < newChartData[y].value_y) {
                        const newValue: IOverviewFunctionElement = newChartData[y];
                        newChartData[y] = newChartData[i];
                        newChartData[i] = newValue;
                    }
                }
            }
        }
        else if (sortingType === 'Value (Low → High )') {
            for (var i: number = 0; i < newChartData.length; ++i) {
                for (var y: number = i; y < newChartData.length; ++y) {
                    if (newChartData[i].value_y > newChartData[y].value_y) {
                        const newValue: IOverviewFunctionElement = newChartData[y];
                        newChartData[y] = newChartData[i];
                        newChartData[i] = newValue;
                    }
                }
            }
        }
        setChartData(newChartData);
    };

    const onSortTypeChange = (selected_element: any) => {
        setSortingType(selected_element);
        const newChartData: IOverviewFunctionElement[] = [...supportingData.filteringData];
        
        // Remove duplicates before sorting
        const uniqueData = newChartData.filter((element, index, self) => 
            index === self.findIndex(e => 
                (e._uuid && e._uuid === element._uuid) || 
                (e.id && e.id === element.id) ||
                (e.family === element.family && e.category === element.category)
            )
        );
        
        if (selected_element === 'Value (High → Low)') {
            for (var i: number = 0; i < uniqueData.length; ++i) {
                for (var y: number = i; y < uniqueData.length; ++y) {
                    if (uniqueData[i].value_y < uniqueData[y].value_y) {
                        const newValue: IOverviewFunctionElement = uniqueData[y];
                        uniqueData[y] = uniqueData[i];
                        uniqueData[i] = newValue;
                    }
                }
            }
        }
        else if (selected_element === 'Value (Low → High )') {
            for (var i: number = 0; i < uniqueData.length; ++i) {
                for (var y: number = i; y < uniqueData.length; ++y) {
                    if (uniqueData[i].value_y > uniqueData[y].value_y) {
                        const newValue: IOverviewFunctionElement = uniqueData[y];
                        uniqueData[y] = uniqueData[i];
                        uniqueData[i] = newValue;
                    }
                }
            }
        }
        else if (selected_element === 'A → Z') {

        }
        else {

        }
        setChartData(uniqueData);
    };

    React.useEffect(() => {
        const newCategories: Set<string> = new Set();
        var newSelectedCategory: string = '';
        // getting categories 
        props.data.forEach((element: IOverviewFunctionElement) => {
            newCategories.add(element.category);
            newSelectedCategory = element.category;
        });
        setCategories(Array.from(newCategories));
        
        // Only call onCategoryChange if we don't have a selected category or if the current category doesn't exist in new data
        if (!selectedCategory || !Array.from(newCategories).includes(selectedCategory)) {
            onCategoryChange(newSelectedCategory);
                 } else {
             // Just update the chart data with current category and sort
             var newFilteringData: IOverviewFunctionElement[] = [];
             if (selectedCategory !== '') {
                 props.data.forEach((element: IOverviewFunctionElement) => {
                     if (element.category === selectedCategory) {
                         newFilteringData.push(element);
                     }
                 });
             }
             
             // Remove duplicates
             const uniqueData = newFilteringData.filter((element, index, self) => 
                 index === self.findIndex(e => 
                     (e._uuid && e._uuid === element._uuid) || 
                     (e.id && e.id === element.id) ||
                     (e.family === element.family && e.category === element.category)
                 )
             );
             
             supportingData.filteringData = uniqueData;
             const newChartData: IOverviewFunctionElement[] = [...uniqueData];
             if (sortingType === 'Value (High → Low)') {
                 for (var i: number = 0; i < newChartData.length; ++i) {
                     for (var y: number = i; y < newChartData.length; ++y) {
                         if (newChartData[i].value_y < newChartData[y].value_y) {
                             const newValue: IOverviewFunctionElement = newChartData[y];
                             newChartData[y] = newChartData[i];
                             newChartData[i] = newValue;
                         }
                     }
                 }
             }
             else if (sortingType === 'Value (Low → High )') {
                 for (var i: number = 0; i < newChartData.length; ++i) {
                     for (var y: number = i; y < newChartData.length; ++y) {
                         if (newChartData[i].value_y > newChartData[y].value_y) {
                             const newValue: IOverviewFunctionElement = newChartData[y];
                             newChartData[y] = newChartData[i];
                             newChartData[i] = newValue;
                         }
                     }
                 }
             }
             setChartData(newChartData);
         }
    }, [props.data]);

    return (
        <div className={styles.productFamilies}>
            <div className={styles.header}>Product Families</div>
            <div className={styles.content}>
                <div className={styles.contentContainer}>
                    <div className={styles.filteringRow}>
                        <div className={styles.sortDropdown}>
                            <SortArrowIcon/>
                            <span>Sort by:</span>
                            <SelectBox
                                data={sortingTypeList}
                                selectedElement={sortingType}
                                onSelectionChanged={onSortTypeChange}
                            />
                        </div>
                        <SelectBox
                            data={categories}
                            selectedElement={selectedCategory}
                            onSelectionChanged={onCategoryChange}
                        />
                    </div>
                    <div className={styles.chartRow}>
                        <Chart
                            data={chartData}
                            selectedFamily={props.selectedFamily}
                            onFamilyChange={props.onFamilyChange}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};