import React, { useMemo } from 'react';
import styles from './pieChart.module.scss';
import { PieChart } from 'devextreme-react';
import { Connector, Label, Legend, Series } from 'devextreme-react/chart';

// Types and interfaces
interface PieChartDataItem {
    name: string;
    value: number;
    color: string;
}

interface IPieChartProps {
    data: PieChartDataItem[];
    chartName: string;
}

// Constants
const CHART_ID = 'region-pie-chart-8981238731';
const FALLBACK_COLOR = '#FBFBFB';

// Custom hook for palette management
const usePalette = (data: PieChartDataItem[]) => {
    return useMemo(() => {
        if (!data || data.length === 0) {
            return [FALLBACK_COLOR];
        }
        
        const colors = data.map(item => item.color);
        return colors.length > 0 ? colors : [FALLBACK_COLOR];
    }, [data]);
};

// Custom hook for legend elements
const useLegendElements = (data: PieChartDataItem[]) => {
    return useMemo(() => {
        return data.map((element, index) => (
            <div 
                className={styles.legendElement}
                key={`${element.name}-${index}`}
            >
                <div 
                    className={styles.circle}
                    style={{ backgroundColor: element.color }}
                />
                <div className={styles.text}>{element.name}</div>
            </div>
        ));
    }, [data]);
};

// Utility functions
const validateData = (data: PieChartDataItem[]): boolean => {
    return Array.isArray(data) && data.length > 0 && data.every(item => 
        item && typeof item.name === 'string' && typeof item.value === 'number' && typeof item.color === 'string'
    );
};

const customizeText = (e: any): string => {
    return e.valueText || '';
};

// Main component
export const RegionPieChart: React.FC<IPieChartProps> = ({ data, chartName }) => {
    // Validation
    if (!validateData(data)) {
        return (
            <div className={styles.pieChart}>
                <div className={styles.content}>
                    <div className={styles.emptyState}>
                        <div className={styles.emptyStateText}>
                            No data available for {chartName}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Custom hooks
    const palette = usePalette(data);
    const legendElements = useLegendElements(data);

    // Memoized chart configuration
    const chartConfig = useMemo(() => ({
        id: CHART_ID,
        dataSource: data,
        palette: palette
    }), [data, palette]);

    // Memoized series configuration
    const seriesConfig = useMemo(() => ({
        argumentField: "name" as const,
        valueField: "value" as const
    }), []);

    // Memoized label configuration
    const labelConfig = useMemo(() => ({
        visible: true,
        format: 'percent' as const,
        customizeText
    }), []);

    // Memoized legend configuration
    const legendConfig = useMemo(() => ({
        visible: false
    }), []);

    return (
        <div className={styles.pieChart}>
            <div className={styles.content}>
                {/* Header Section */}
                <div className={styles.additionalInfoRow}>
                    <div className={styles.beforePart}>
                        <div className={styles.chartName}>{chartName}</div>
                    </div>
                    <div className={styles.afterPart}>
                        {/* Future extend button can be added here */}
                    </div>
                </div>

                {/* Chart Container */}
                <div className={styles.pieChartContainer}>
                    <PieChart {...chartConfig}>
                        <Series {...seriesConfig}>
                            <Label {...labelConfig}>
                                <Connector visible={true} width={1} />
                            </Label>
                        </Series>
                        <Legend {...legendConfig} />
                    </PieChart>
                    
                    {/* Custom Legend */}
                    <div className={styles.legend}>
                        {legendElements}
                    </div>
                </div>
            </div>
        </div>
    );
};