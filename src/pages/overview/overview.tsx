import React from 'react';
import styles from './overview.module.scss';
import { ICsFunction, IWorkspace } from '../../models';
import { RootState } from '../../redux/reducers';
import { useSelector } from 'react-redux';
import { KpiPerformance } from '../../components/pages/overview/kpi-performance/kpi-performance';
import { ProductFamilies } from '../../components/pages/overview/product-families/product-families';
// import TestData from './test_data.json';
import { PerformanceMetrics } from '../../components/pages/overview/performance-metrics/performance-metrics';
import { HistoricalKeyFigureDevelopment } from '../../components/pages/overview/historical-key-figure-development/historical-key-figure-development';
import { KpiComplexity } from '../../components/pages/overview/kpi-complexity/kpi-complexity';
import { WorldMap } from '../../components/pages/overview/world-map/world-map';
import { PortfolioDevelopment } from '../../components/pages/overview/portfolio-development/portfolio-development';
import { Regions } from '../../components/pages/overview/regions/regions';
import { dataService } from '../../services';
import { NoData } from '../../components/pages/overview/components/no-data/no-data';

interface IOverviewProps {
}

export interface IOverviewFunctionElement {
    _uuid: string;
    id: string;
    visual: string;
    category: string;
    family: string;
    subclass: string;
    value_x: string;
    value_y: number;
}

enum EVisualType {
    KPI_PERFORMANCE,
    PRODUCT_FAMILIES,
    PERFORMANCE_METRICS,
    HISTORICAL_KEY_FIGURE_DEVELOPMENT,
    WORLD_MAP,
    REGIONS,
    KPI_COMPLEXITY,
    PORTFOLIO_DEVELOPMENT
}

export const OverviewPage: React.FC<IOverviewProps> = (props) => {
    // REDUX
    const csWsFunctions: any[] = useSelector((state: RootState) => state.csFunctions.csWsFunctions);
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    // ACTIONS
    // STATE
    const [overviewFunction, setOverviewFunction] = React.useState<ICsFunction | undefined>(undefined);
    const [data, setData] = React.useState<Map<EVisualType, IOverviewFunctionElement[]>>(new Map([
            [EVisualType.HISTORICAL_KEY_FIGURE_DEVELOPMENT, []],
            [EVisualType.KPI_COMPLEXITY, []],
            [EVisualType.KPI_PERFORMANCE, []],
            [EVisualType.PERFORMANCE_METRICS, []],
            [EVisualType.PORTFOLIO_DEVELOPMENT, []],
            [EVisualType.PRODUCT_FAMILIES, []],
            [EVisualType.REGIONS, []],
            [EVisualType.WORLD_MAP, []],
    ]));
    const [isFunctionDataLoading, setIsFunctionDataLoading] = React.useState<boolean>(true);
    const [selectedFamily, setSelectedFamily] = React.useState<string>('Total');
    // const [isFamilyDataLoading, setIsFamilyDataLoading] = React.useState<boolean>(false);

    const onFamilyChange = (selected_family: string): void => {
        if (selectedFamily === selected_family) {
            setSelectedFamily('Total');
        }
        else {
            setSelectedFamily(selected_family);
        }
    };

    const getFunctionData = async (overview_function: ICsFunction) => {
        var overviewTableData: IOverviewFunctionElement[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, `${overview_function.function_label}_diagram`);
        // overviewTableData = TestData;
        if (overviewTableData.length === 1) {
            setIsFunctionDataLoading(false);
            setOverviewFunction(undefined);
            return null;
        }
        else {
            const newData: Map<EVisualType, IOverviewFunctionElement[]> = new Map();
            data.forEach((element: IOverviewFunctionElement[], key: EVisualType) => {
                newData.set(key, []);
            });
            // const parsedData: Map<EVisualType, IOverviewFunctionElement> = new Map();
            var isTotalFamily: boolean = false;
            const errorData: IOverviewFunctionElement[] = [];
            overviewTableData.forEach((element: IOverviewFunctionElement) => {
                switch (element.visual) {
                    case 'KPI Performance':
                        newData.get(EVisualType.KPI_PERFORMANCE)?.push(element);
                        break;
                    case 'Product Families':
                        newData.get(EVisualType.PRODUCT_FAMILIES)?.push(element);
                        break;
                    case 'Performance Metrics':
                        if (element.family === 'Total') {
                            isTotalFamily = true;
                        }
                        newData.get(EVisualType.PERFORMANCE_METRICS)?.push(element);
                        break;
                    case 'Historical key figure development':
                        newData.get(EVisualType.HISTORICAL_KEY_FIGURE_DEVELOPMENT)?.push(element);
                        break;
                    case 'World Map':
                        newData.get(EVisualType.WORLD_MAP)?.push(element);
                        break;
                    case 'Regions':
                        newData.get(EVisualType.REGIONS)?.push(element);
                        break;
                    case 'KPI Complexity':
                        newData.get(EVisualType.KPI_COMPLEXITY)?.push(element);
                        break;
                    case 'Portfolio development':
                        newData.get(EVisualType.PORTFOLIO_DEVELOPMENT)?.push(element);
                        break;
                    default:
                        errorData.push(element);
                        // console.log(`Sorry, we are have ERROR`);
                }
            });
            console.log(errorData);
            setData(newData);
            if (isTotalFamily) {
                setSelectedFamily('Total');
            }
        }
        setIsFunctionDataLoading(false);
    };

    React.useEffect(() => {
        setIsFunctionDataLoading(true);
        var functionNew: ICsFunction | undefined = undefined;
        csWsFunctions.forEach((func: ICsFunction, index: number) => {
            if (func.csFunctionCategoryId === 9) {
                functionNew = func;
                setOverviewFunction(func);
            }
        });
        if (functionNew === undefined) {
            setIsFunctionDataLoading(false);
        }
        else {
            getFunctionData(functionNew);
        }
    }, [csWsFunctions]);

    return (
        <>
            <div className={styles['overview-page']}>
                <div className={styles['content']}>
                    {isFunctionDataLoading ?
                        <div className={styles['function-data-loading']}>
                            <div className={styles['text']}>LOADING...</div>
                        </div>
                        :
                        overviewFunction === undefined ?
                            <NoData/>
                            :
                            <div className={styles['function-data']}>
                                <KpiPerformance
                                    data={data.get(EVisualType.KPI_PERFORMANCE)!}
                                />

                                <ProductFamilies
                                    data={data.get(EVisualType.PRODUCT_FAMILIES)!}
                                    selectedFamily={selectedFamily}
                                    onFamilyChange={onFamilyChange}
                                />

                                <PerformanceMetrics
                                    data={data.get(EVisualType.PERFORMANCE_METRICS)!}
                                    selectedFamily={selectedFamily}
                                />

                                <HistoricalKeyFigureDevelopment
                                    data={data.get(EVisualType.HISTORICAL_KEY_FIGURE_DEVELOPMENT)!}
                                    selectedFamily={selectedFamily}
                                />

                                <WorldMap
                                    data={data.get(EVisualType.WORLD_MAP)!}
                                    selectedFamily={selectedFamily}
                                />

                                <Regions
                                    data={data.get(EVisualType.REGIONS)!}
                                    selectedFamily={selectedFamily}
                                />

                                <KpiComplexity
                                    data={data.get(EVisualType.KPI_COMPLEXITY)!}
                                />

                                <PortfolioDevelopment
                                    data={data.get(EVisualType.PORTFOLIO_DEVELOPMENT)!}
                                />
                            </div>
                    }
                </div>
            </div>
        </>
    );
};