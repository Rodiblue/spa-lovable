import React from 'react';
import styles from './performanceMetrics.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { DataGrid } from 'devextreme-react';
import { Column, Selection } from 'devextreme-react/data-grid';
import ArrowUpIcon from '../../../../assets/overview/arrow-up-24-icon.svg?react';
import ArrowDownIcon from '../../../../assets/overview/arrow-down-24-icon.svg?react';
import { SelectBox } from '../select-box/selectBox';

interface IPerformanceMetricsProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
}

interface ITableData {
    metrics: string;
    current_period: number;
    growth_rate: number;
    last_period: number;
}

// Cell and header renderers moved outside the component for memoization and clarity
const metricsCellRender = (e: any) => (
    <div className={`${styles['cell-render']} ${styles['metrics-cell-render']}`}>{e.displayValue}</div>
);
const metricsHeaderCellRender = (e: any) => (
    <div className={`${styles['cell-render']} ${styles['metrics-header-cell-render']}`}>{e.column.caption}</div>
);
const currentPeriodCellRender = (e: any) => (
    <div className={`${styles['cell-render']} ${styles['current-period-cell-render']}`}>{e.displayValue} €</div>
);
const currentPeriodHeaderCellRender = (e: any) => (
    <div className={`${styles['cell-render']} ${styles['current-period-header-cell-render']}`}>{e.column.caption}</div>
);
const growthRateCellRender = (e: any) => {
    if (e.displayValue > 0) {
        return <div className={`${styles['cell-render']} ${styles['growth-rate-cell-render']}`}><ArrowUpIcon />{`+${(e.displayValue * 100).toFixed(1)}%`}</div>;
    } else if (e.displayValue < 0) {
        return <div className={`${styles['cell-render']} ${styles['growth-rate-cell-render']}`}><ArrowDownIcon />{`${(e.displayValue * 100).toFixed(1)}%`}</div>;
    } else {
        return <div className={`${styles['cell-render']} ${styles['growth-rate-cell-render']}`}>0</div>;
    }
};
const growthRateHeaderCellRender = (e: any) => (
    <div className={`${styles['cell-render']} ${styles['growth-rate-header-cell-render']}`}>{e.column.caption}</div>
);
const lastPeriodCellRender = (e: any) => (
    <div className={`${styles['cell-render']} ${styles['last-period-cell-render']}`}>{e.displayValue} €</div>
);
const lastPeriodHeaderCellRender = (e: any) => (
    <div className={`${styles['cell-render']} ${styles['last-period-header-cell-render']}`}>{e.column.caption}</div>
);

export const PerformanceMetrics: React.FC<IPerformanceMetricsProps> = ({ data, selectedFamily }) => {
    // State for selected category
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');

    // Memoized filtering of data by selected family
    const filteredDataByFamily: IOverviewFunctionElement[] = React.useMemo(() => {
        return data.filter((element) => selectedFamily === element.family);
    }, [data, selectedFamily]);

    // Memoized categories and default selected category
    const categories: string[] = React.useMemo(() => {
        const set = new Set<string>();
        filteredDataByFamily.forEach((element) => set.add(element.value_x));
        return Array.from(set);
    }, [filteredDataByFamily]);

    // Ensure selectedCategory is always valid
    React.useEffect(() => {
        if (categories.length === 0) {
            setSelectedCategory('');
        } else if (!categories.includes(selectedCategory)) {
            setSelectedCategory(categories[categories.length - 1]);
        }
    }, [categories, selectedCategory]);

    // Memoized table data based on selected category
    const tableData: ITableData[] = React.useMemo(() => {
        if (!selectedCategory) return [];
        const filteringDataByCategory: IOverviewFunctionElement[] = filteredDataByFamily.filter(
            (element) => selectedCategory === element.value_x
        );
        // Predefined metrics
        const metricsMap: Record<string, ITableData> = {
            'Revenue': { metrics: 'Revenue', current_period: 0, growth_rate: 0, last_period: 0 },
            'Sales Quantity': { metrics: 'Sales Quantity', current_period: 0, growth_rate: 0, last_period: 0 },
            'Spendings': { metrics: 'Spendings', current_period: 0, growth_rate: 0, last_period: 0 },
            'Purchase Quantity': { metrics: 'Purchase Quantity', current_period: 0, growth_rate: 0, last_period: 0 },
        };
        // Fill metrics from data
        filteringDataByCategory.forEach((element) => {
            if (!metricsMap[element.category]) {
                metricsMap[element.category] = {
                    metrics: element.category,
                    current_period: 0,
                    growth_rate: 0,
                    last_period: 0,
                };
            }
            if (element.subclass === 'Current period') {
                metricsMap[element.category].current_period = Number(element.value_y);
            } else if (element.subclass === 'Growth rate') {
                metricsMap[element.category].growth_rate = Number(element.value_y);
            } else if (element.subclass === 'Last period') {
                metricsMap[element.category].last_period = Number(element.value_y);
            }
        });
        return Object.values(metricsMap);
    }, [filteredDataByFamily, selectedCategory]);

    // Handler for category change
    const onCategoryChange = React.useCallback((selected_category: string) => {
        setSelectedCategory(selected_category);
    }, []);

    return (
        <div className={styles['performance-metrics']}>
            <div className={styles['header']}>Performance Metrics</div>
            <div className={styles['content']}>
                <div className={styles['content-container']}>
                    <div className={styles['filtering-row']}>
                        <div className={styles['family-name']}>
                            {selectedFamily === 'Total' ? null : <><span>Product family:</span> {selectedFamily}</>}
                        </div>
                        <SelectBox
                            data={categories}
                            selectedElement={selectedCategory}
                            onSelectionChanged={onCategoryChange}
                        />
                    </div>
                    <div className={styles['metrics-table-container']}>
                        {tableData.length === 0 ? (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>No data available for the selected category.</div>
                        ) : (
                            <DataGrid
                                id="overview-performance-metrics-32991"
                                className={styles['metrics-table']}
                                dataSource={tableData}
                                keyExpr="metrics"
                                showBorders={true}
                                columnAutoWidth={true}
                                showColumnLines={false}
                                showRowLines={true}
                                showColumnHeaders={true}
                                height={'100%'}
                            >
                                <Selection mode="none" />
                                <Column
                                    caption="Metrics"
                                    dataField="metrics"
                                    alignment="left"
                                    cellRender={metricsCellRender}
                                    headerCellRender={metricsHeaderCellRender}
                                />
                                <Column
                                    caption="Current period"
                                    dataField="current_period"
                                    alignment="left"
                                    cellRender={currentPeriodCellRender}
                                    headerCellRender={currentPeriodHeaderCellRender}
                                />
                                <Column
                                    caption="Last period"
                                    dataField="last_period"
                                    alignment="left"
                                    cellRender={lastPeriodCellRender}
                                    headerCellRender={lastPeriodHeaderCellRender}
                                />
                                <Column
                                    caption="Growth rate"
                                    dataField="growth_rate"
                                    alignment="left"
                                    cellRender={growthRateCellRender}
                                    headerCellRender={growthRateHeaderCellRender}
                                />
                            </DataGrid>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};