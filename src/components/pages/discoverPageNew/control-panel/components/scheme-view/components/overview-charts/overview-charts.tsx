import React from 'react';
import styles from './overview-charts.module.scss';
import { IOverviewChartsData } from '../../../../../../discover-page-components/graphs/parentGraph';
import { OverviewChart } from './overview-chart/overview-chart';

interface IOverviewChartsProps {
    overview_charts_data: IOverviewChartsData[];
}

export const OverviewCharts: React.FC<IOverviewChartsProps> = (props) => {

    const renderOverviewCharts = (): JSX.Element[] => {
        const overview_charts: JSX.Element[] = [];
        props.overview_charts_data.forEach((overview_chart_data: IOverviewChartsData, index: number) => {
            overview_charts.push(
                <OverviewChart
                    overview_chart_data={overview_chart_data}
                    key={index}
                />
            );
        });
        return overview_charts;
    };

    return (
        <>
            <div className={styles['overview-charts']}>
                {renderOverviewCharts()}
            </div>
        </>
    );
};