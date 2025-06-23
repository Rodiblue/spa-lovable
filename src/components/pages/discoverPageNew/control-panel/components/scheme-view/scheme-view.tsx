import React from 'react';
import styles from './scheme-view.module.scss';
import { OverviewCharts } from './components/overview-charts/overview-charts';
import SchemeGraph from '../../../../discover-page-components/graphs/schemesGraph';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/reducers';
import { IOverviewChartsData } from '../../../../discover-page-components/graphs/parentGraph';

interface ISchemeViewProps {

}

export const SchemeView: React.FC<ISchemeViewProps> = (props) => {
    // REDUX
    const scheme_graph: SchemeGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.scheme_graph);
    // STATE
    const [overview_charts_data, set_overview_charts_data] = React.useState<IOverviewChartsData[]>([]);

    React.useEffect(() => {
        if (scheme_graph !== undefined) {
            set_overview_charts_data(scheme_graph.getOverviewChartsData());
        }
        else {
            set_overview_charts_data([]);
        }
    }, [scheme_graph]);

    return (
        <>
            <div className={styles['scheme-view']}>
                <OverviewCharts
                    overview_charts_data={overview_charts_data}
                />
            </div>
        </>
    );
};