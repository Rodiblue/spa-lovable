import React from 'react';
import styles from './performance-metrics.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { DataGrid } from 'devextreme-react';
import { Column, Selection } from 'devextreme-react/data-grid';
import ArrowUpIcon from '../../../../assets/overview/arrow-up-24-icon.svg?react';
import ArrowDownIcon from '../../../../assets/overview/arrow-down-24-icon.svg?react';
import { SelectBox } from '../components/select-box/select-box';

interface IPerformanceMetricsProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
}

interface ITableData {
    metrics: string;
    current_period: number;
    growth_rate: number;
    last_period: number
}

interface ISupportingData {
    filtaringDataByFamily: IOverviewFunctionElement[];
}

export const PerformanceMetrics: React.FC<IPerformanceMetricsProps> = (props) => {
    const [tableData, setTableData] = React.useState<ITableData[]>([]);
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');
    const [categories, setCategories] = React.useState<string[]>([]);
    const [supportingData] = React.useState<ISupportingData>({filtaringDataByFamily: []});

    const onCategoryChange = (selected_category: string) => {
        setSelectedCategory(selected_category);
        const filteringDataByCategory: IOverviewFunctionElement[] = [];
        supportingData.filtaringDataByFamily.forEach((element: IOverviewFunctionElement) => {
            if (selected_category === element.value_x) {
                filteringDataByCategory.push(element);
            }
        });
        const newTableData: Map<string, ITableData> = new Map([
            ['Revenue', {metrics: 'Revenue', current_period: 0, growth_rate: 0, last_period: 0}],
            ['Sales Quantity', {metrics: 'Sales Quantity', current_period: 0, growth_rate: 0, last_period: 0}],
            ['Spendings', {metrics: 'Spendings', current_period: 0, growth_rate: 0, last_period: 0}],
            ['Purchase Quantity', {metrics: 'Purchase Quantity', current_period: 0, growth_rate: 0, last_period: 0}]
        ]);
        filteringDataByCategory.forEach((element: IOverviewFunctionElement) => {
            if (!newTableData.has(element.category)) {
                newTableData.set(element.category, {metrics: element.category, current_period: 0, growth_rate: 0, last_period: 0});
            }
            if (element.subclass === 'Current period') {
                newTableData.get(element.category)!.current_period = Number(element.value_y);
            }
            else if (element.subclass === 'Growth rate') {
                newTableData.get(element.category)!.growth_rate = Number(element.value_y);
            }
            else if (element.subclass === 'Last period') {
                newTableData.get(element.category)!.last_period = Number(element.value_y);
            }
        });
        const newTableDataArray: ITableData[] = [];
        newTableData.forEach((element: ITableData) => {
            newTableDataArray.push(element);
        });
        setTableData(newTableDataArray);
    };

    const metricsCellRender = (e: any) => {
        return (
            <div className={`${styles.cellRender} ${styles.metricsCellRender}`}>{e.displayValue}</div>
        );
    };
    const metricsHeaderCellRender = (e: any) => {
        return (
            <div className={`${styles.cellRender} ${styles.metricsHeaderCellRender}`}>{e.column.caption}</div>
        );
    };

    const currentPeriodCellRender = (e: any) => {
        return (
            <div className={`${styles.cellRender} ${styles.currentPeriodCellRender}`}>{e.displayValue} €</div>
        );
    };
    const currentPeriodHeaderCellRender = (e: any) => {
        return (
            <div className={`${styles.cellRender} ${styles.currentPeriodHeaderCellRender}`}>{e.column.caption}</div>
        );
    };

    const growthRateCellRender = (e: any) => {
        var value: JSX.Element = <div className={`${styles.cellRender} ${styles.growthRateCellRender}`}>{e.displayValue}</div>;
        if (e.displayValue > 0) {
            value = <div className={`${styles.cellRender} ${styles.growthRateCellRender}`}><ArrowUpIcon/>{`+${(e.displayValue * 100).toFixed(1)}%`}</div>;
        }
        else if (e.displayValue < 0) {
            value = <div className={`${styles.cellRender} ${styles.growthRateCellRender}`}><ArrowDownIcon/>{`${(e.displayValue * 100).toFixed(1)}%`}</div>;
        }
        else {
            value = <div className={`${styles.cellRender} ${styles.growthRateCellRender}`}>0</div>;
        }
        return (value);
    };
    const growthRateHeaderCellRender = (e: any) => {
        return (
            <div className={`${styles.cellRender} ${styles.growthRateHeaderCellRender}`}>{e.column.caption}</div>
        );
    };

    const lastPeriodCellRender = (e: any) => {
        return (
            <div className={`${styles.cellRender} ${styles.lastPeriodCellRender}`}>{e.displayValue} €</div>
        );
    };
    const lastPeriodHeaderCellRender = (e: any) => {
        return (
            <div className={`${styles.cellRender} ${styles.lastPeriodHeaderCellRender}`}>{e.column.caption}</div>
        );
    };

    React.useEffect(() => {
        const filteringData: IOverviewFunctionElement[] = [];
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (props.selectedFamily === element.family) {
                filteringData.push(element);
            }
        });
        supportingData.filtaringDataByFamily = filteringData;
        var newSelectedCategory: string = '';
        const newCategries: Set<string> = new Set();
        filteringData.forEach((element: IOverviewFunctionElement) => {
            newCategries.add(element.value_x);
            newSelectedCategory = element.value_x;
        });
        if (selectedCategory !== '') {
            if (newCategries.has(selectedCategory)) {
                newSelectedCategory = selectedCategory;
            }
        }
        setCategories(Array.from(newCategries));
        onCategoryChange(newSelectedCategory);
    }, [props.data, props.selectedFamily]);
    
    return (
        <div className={styles.performanceMetrics}>
            <div className={styles.header}>Performance Metrics</div>
            <div className={styles.content}>
                <div className={styles.contentContainer}>
                    <div className={styles.filteringRow}>
                        <div className={styles.familyName}>{props.selectedFamily === 'Total' ? <></> : <><span>Product family:</span> {props.selectedFamily}</>}</div>
                        <SelectBox
                            data={categories}
                            selectedElement={selectedCategory}
                            onSelectionChanged={onCategoryChange}
                        />
                    </div>
                    <div className={styles.metricsTableContainer}>
                        <DataGrid
                            id='overview-performance-metrics-32991'
                            className={styles.metricsTable}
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
                    </div>
                </div>
            </div>
        </div>
    );
};