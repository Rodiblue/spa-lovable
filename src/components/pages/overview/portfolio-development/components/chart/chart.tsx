import React, { useMemo, useCallback } from 'react';
import styles from './chart.module.scss';
import Chart, { Series, ArgumentAxis, Label, Grid, ValueAxis, Title, Tooltip as ChartTooltip } from 'devextreme-react/chart';
import { IChartInfo } from '../../portfolioDevelopment';

interface IStatisticsChartProps {
    data: IChartInfo;
}

export const StatisticsChart: React.FC<IStatisticsChartProps> = (props) => {
    const chartRef = React.useRef<any>(null);

    // Memoize chart data to prevent unnecessary re-renders
    const chartDataSource = useMemo(() => {
        return props.data.chartData?.length > 0 ? props.data.chartData : [];
    }, [props.data.chartData]);

    // Memoize tooltip formatter for better performance
    const customizeTooltip = useCallback((arg: any) => {
        if (!arg || !arg.argumentText || !arg.valueText) {
            return { text: 'No data available' };
        }
        return { 
            text: `${props.data.chartName}: ${arg.argumentText} → ${arg.valueText}`,
            html: `<div class="custom-tooltip">
                <div class="tooltip-title">${props.data.chartName}</div>
                <div class="tooltip-content">
                    <span class="tooltip-label">Value:</span> ${arg.valueText}
                </div>
            </div>`
        };
    }, [props.data.chartName]);

    // Handle chart resize and re-render when data changes
    React.useEffect(() => {
        if (chartRef.current?.instance) {
            // Use requestAnimationFrame for smoother rendering
            requestAnimationFrame(() => {
                // Check if render method exists before calling it
                if (typeof chartRef.current.instance.render === 'function') {
                    chartRef.current.instance.render();
                } else if (typeof chartRef.current.instance.repaint === 'function') {
                    // Fallback to repaint method if render doesn't exist
                    chartRef.current.instance.repaint();
                }
            });
        }
    }, [chartDataSource]);

    // Don't render if no data or chart is not visible
    if (!props.data.isVisible || !chartDataSource.length) {
        return null;
    }

    return (
        <div 
            className={styles['chart']}
            role="region"
            aria-label={`${props.data.chartName} chart`}
        >
            <div className={styles['chart-container']}>
                <Chart
                    ref={chartRef}
                    className="statistics-chart"
                    dataSource={chartDataSource}
                    redrawOnResize={true}
                    adaptiveLayout={{
                        width: 200,
                        height: 200,
                        keepLabels: true
                    }}
                    onLegendClick={(e: any) => e.preventDefault()}
                >
                    <Series
                        valueField="value"
                        argumentField="name"
                        type="spline"
                        color={props.data.color}
                        point={{ 
                            visible: true,
                            size: 12,
                            symbol: 'circle',
                            border: {
                                visible: true,
                                width: 1,
                                color: props.data.color
                            }
                        }}
                        showInLegend={false}
                        selectionMode="none"
                        width={2}
                    />
                    <ArgumentAxis
                        visible={true}
                        tick={{ visible: false }}
                        color="#e0e0e0"
                        type="discrete"
                        label={{
                            wordWrap: "none",
                            overlappingBehavior: "none",
                            font: { size: 12 }
                        }}
                    >
                        <Grid visible={false} />
                    </ArgumentAxis>
                    <ValueAxis
                        visible={true}
                        tick={{ visible: false }}
                        color="#e0e0e0"
                        label={{
                            font: { size: 11 },
                            format: "fixedPoint",
                            precision: 0
                        }}
                    >
                        <Title 
                            text={props.data.chartName}
                            font={{ size: 14, weight: 600 }}
                        />
                        <Grid visible={true} color="#e0e0e0" />
                    </ValueAxis>
                    <ChartTooltip
                        enabled={true}
                        customizeTooltip={customizeTooltip}
                        location="edge"
                        zIndex={1000}
                    />
                </Chart>
            </div>
        </div>
    );
};