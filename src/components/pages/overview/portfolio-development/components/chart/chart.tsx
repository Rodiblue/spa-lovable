import React from 'react';
import styles from './chart.module.scss';
import { Chart } from 'devextreme-react';
import { Series, ArgumentAxis, Label, Grid, ValueAxis, Title } from 'devextreme-react/chart';
import { Tooltip as ChartTooltip } from 'devextreme-react/chart';
import { IChartInfo } from '../../portfolio-development';

interface IStatisticsChartProps {
    data: IChartInfo;
}

export const StatisticsChart: React.FC<IStatisticsChartProps> = (props) => {
    const chartRef = React.useRef<any>(null);

    React.useEffect(() => {
        if (chartRef.current && chartRef.current.instance && typeof chartRef.current.instance._resizeHandler === 'function') {
            chartRef.current.instance._resizeHandler();
        }
    }, [props.data]);

    return (
        <div className={styles.chart}>
            <div className={styles.chartContainer}>
                <Chart
                    ref={chartRef}
                    id={'statistics-chart-38097894'}
                    dataSource={props.data.chartData}
                    // width="100%"
                    // height="100%"
                    redrawOnResize={true}
                >
                    <Series
                        valueField="value"
                        argumentField="name"
                        // type="line"
                        type={'spline'}
                        color={props.data.color}
                        point={{ visible: true }}
                        showInLegend={false}
                    />
                    {/* <Animation
                        easing="linear"
                        duration={1500}
                    /> */}
                    <ArgumentAxis
                        visible={true}
                        tick={{ visible: false}}
                        color={'#e0e0e0'}
                        // maxValueMargin={2}
                        // valueMarginsEnabled={true}
                        type={'discrete'}
                    >
                        <Label  wordWrap="none" overlappingBehavior={'none'}/>
                        <Grid visible={false} />
                        {/* <Label 
                            visible={true}
                            // customizeText={(arg: any) => arg.value}
                            // overlappingBehavior={'stagger'}
                        /> */}
                    </ArgumentAxis>
                    <ValueAxis
                        // minorTickCount={100}
                        visible={true}
                        tick={{ visible: false }}
                        // minorTick={{visible: true}}
                        color={'#e0e0e0'}
                    >
                        <Title text={props.data.chartName}/>
                        <Label/>
                        <Grid visible={true}/>
                    </ValueAxis>
                    <ChartTooltip
                        enabled={true}
                        // customizeTooltip={customizeTooltip}
                    />
                </Chart>
            </div>
        </div>
    );
};