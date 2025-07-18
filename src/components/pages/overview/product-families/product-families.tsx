import React from 'react';
import styles from './product-families.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { Chart } from './components/chart/chart';
import SortArrowIcon from '../../../../assets/overview/arrow-sort-icon.svg';
import { SelectBox } from '../components/select-box/select-box';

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
        supportingData.filteringData = newFilteringData;
        onSortTypeChange(sortingType);
    };

    const onSortTypeChange = (selected_element: any) => {
        setSortingType(selected_element);
        const newChartData: IOverviewFunctionElement[] = [...supportingData.filteringData];
        if (selected_element === 'Value (High → Low)') {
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
        else if (selected_element === 'Value (Low → High )') {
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
        else if (selected_element === 'A → Z') {

        }
        else {

        }
        setChartData(newChartData);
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
        onCategoryChange(newSelectedCategory);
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