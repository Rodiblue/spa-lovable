import React from 'react';
import styles from './overview-chart.module.scss';
import { IOverviewChartsData } from '../../../../../../../discover-page-components/graphs/parentGraph';
import {
    Chart, Series, ArgumentAxis, Grid, ValueAxis
} from 'devextreme-react/chart';
import { Label as ChartLabel } from 'devextreme-react/chart';
import { Tooltip as ChartTooltip } from 'devextreme-react/chart';
import { ScrollView } from 'devextreme-react';

interface IOverviewChartProps {
    overview_chart_data: IOverviewChartsData;
}

export const OverviewChart: React.FC<IOverviewChartProps> = (props) => {
    const [totalCount, setTotalCount] = React.useState<string>('');

    const addSeparator = (lineNumber: number) => {
        let counter: number = lineNumber.toFixed(0).length % 3;
        if (counter !== 0) {
            counter = 3 - counter;
        }
        let selectedChartDataString: string = lineNumber.toFixed(0).toString() ;
        let newSelectedChartData: string = '';
        for (let i: number = 0; i < selectedChartDataString.length; ++i) {
            if (counter === 3) {
                newSelectedChartData = newSelectedChartData + ',';
                counter = 0;
            }
            newSelectedChartData = newSelectedChartData + selectedChartDataString[i];
            counter++;
        }
        setTotalCount(newSelectedChartData);
    };

    const customizeTooltip = (arg: any) => {
        // console.log('Tooltip');
        // console.log(arg);
        return {
            text: `${arg.valueText}`
        };
    };

    React.useEffect(() => {
        addSeparator(props.overview_chart_data.totalCount);
    }, [props.overview_chart_data]);

    return (
        <>
            <div className={styles['overview-chart']}
            >
                <h4 className={styles['text-one']}>Activity</h4>
                <h3 className={styles['text-two']}>{props.overview_chart_data.chartName}</h3>
                <div className={styles['total-number']}>
                    <p>total: <span>{totalCount}</span></p>
                </div>
                <ScrollView className='scroll-chart-container-93498104' direction='horizontal'>
                    <div className='chart-container-93498104'>
                        <Chart id="chart-1-4899843" className='chart-1'
                            dataSource={props.overview_chart_data.dataForChart}
                            style={{height: '220px', width: `calc(100px + ${props.overview_chart_data.dataForChart.length * 100}px)`}}
                        >
                            <Series
                                valueField="axisY"
                                argumentField="axisX"
                                color="#35FCBD"
                                type="bar"
                                showInLegend={false} visible={true}
                                // cornerRadius={10}
                                // barWidth={80}
                            />
                            <ArgumentAxis visible={false}>
                                <ChartLabel wordWrap="none" overlappingBehavior={'none'}/>
                                <Grid visible={false}/>
                                <ChartLabel
                                    // wordWrap="none"
                                    overlappingBehavior={'stagger'}
                                />
                            </ArgumentAxis>
                            <ValueAxis visible={false}>
                                <Grid visible={true}  opacity='0.5'/>
                            </ValueAxis>
                            <ChartTooltip
                                enabled={true}
                                customizeTooltip={customizeTooltip}
                            />
                        </Chart>
                    </div>
                </ScrollView>
            </div>
        </>
    );
};