import React, { useMemo, useCallback } from 'react';
import styles from './productFamilies.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { Chart } from './components/chart/chart';
import SortArrowIcon from '../../../../assets/overview/arrow-sort-icon.svg?react';
import { SelectBox } from '../select-box/selectBox';

interface IProductFamiliesProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
    onFamilyChange: (selectedFamily: string) => void;
}

type SortType = 'Value (High → Low)' | 'Value (Low → High)' | 'A → Z' | 'Z → A';

const SORT_OPTIONS: SortType[] = ['Value (High → Low)', 'Value (Low → High)']; // 'A → Z', 'Z → A' for future use

export const ProductFamilies: React.FC<IProductFamiliesProps> = (props) => {
    // State
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');
    const [sortingType, setSortingType] = React.useState<SortType>('Value (High → Low)');

    // Extract unique categories from data
    const categories = useMemo(() => {
        const uniqueCategories = new Set(props.data.map(element => element.category));
        return Array.from(uniqueCategories);
    }, [props.data]);

    // Remove duplicates from data based on unique identifiers
    const removeDuplicates = useCallback((elements: IOverviewFunctionElement[]): IOverviewFunctionElement[] => {
        return elements.filter((element, index, self) => 
            index === self.findIndex(e => 
                (e._uuid && e._uuid === element._uuid) || 
                (e.id && e.id === element.id) ||
                (e.family === element.family && e.category === element.category)
            )
        );
    }, []);

    // Sort data based on selected sorting type
    const sortData = useCallback((elements: IOverviewFunctionElement[], sortType: SortType): IOverviewFunctionElement[] => {
        const sortedData = [...elements];
        
        switch (sortType) {
            case 'Value (High → Low)':
                return sortedData.sort((a, b) => b.value_y - a.value_y);
            case 'Value (Low → High)':
                return sortedData.sort((a, b) => a.value_y - b.value_y);
            case 'A → Z':
                return sortedData.sort((a, b) => a.family.localeCompare(b.family));
            case 'Z → A':
                return sortedData.sort((a, b) => b.family.localeCompare(a.family));
            default:
                return sortedData;
        }
    }, []);

    // Filter and process chart data
    const chartData = useMemo(() => {
        // Filter by selected category
        const filteredData = selectedCategory 
            ? props.data.filter(element => element.category === selectedCategory)
            : [];

        // Remove duplicates
        const uniqueData = removeDuplicates(filteredData);

        // Sort data
        return sortData(uniqueData, sortingType);
    }, [props.data, selectedCategory, sortingType, removeDuplicates, sortData]);

    // Handle category change
    const handleCategoryChange = useCallback((category: string) => {
        setSelectedCategory(category);
    }, []);

    // Handle sort type change
    const handleSortTypeChange = useCallback((sortType: SortType) => {
        setSortingType(sortType);
    }, []);

    // Set initial category when data changes
    React.useEffect(() => {
        if (categories.length > 0 && !selectedCategory) {
            setSelectedCategory(categories[0]);
        } else if (selectedCategory && !categories.includes(selectedCategory)) {
            // If current category doesn't exist in new data, select first available
            setSelectedCategory(categories[0] || '');
        }
    }, [categories, selectedCategory]);

    return (
        <div className={styles['product-families']}>
            <div className={styles['header']}>Product Families</div>
            <div className={styles['content']}>
                <div className={styles['content-container']}>
                    <div className={styles['filtering-row']}>
                        <div className={styles['sort-dropdown']}>
                            <SortArrowIcon />
                            <span>Sort by:</span>
                            <SelectBox
                                data={SORT_OPTIONS}
                                selectedElement={sortingType}
                                onSelectionChanged={handleSortTypeChange}
                            />
                        </div>
                        <SelectBox
                            data={categories}
                            selectedElement={selectedCategory}
                            onSelectionChanged={handleCategoryChange}
                        />
                    </div>
                    <div className={styles['chart-row']}>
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