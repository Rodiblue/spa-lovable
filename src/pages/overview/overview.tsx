import React, { useCallback, useEffect, useMemo, useState } from 'react';
import styles from './overview.module.scss';
import { ICsFunction, IWorkspace } from '../../models';
import { RootState } from '../../redux/reducers';
import { useSelector } from 'react-redux';
import { KpiPerformance } from '../../components/pages/overview/kpi-performance/kpi-performance';
import { ProductFamilies } from '../../components/pages/overview/product-families/product-families';
import { PerformanceMetrics } from '../../components/pages/overview/performance-metrics/performance-metrics';
import { HistoricalKeyFigureDevelopment } from '../../components/pages/overview/historical-key-figure-development/historical-key-figure-development';
import { KpiComplexity } from '../../components/pages/overview/kpi-complexity/kpi-complexity';
import { WorldMap } from '../../components/pages/overview/world-map/world-map';
import { PortfolioDevelopment } from '../../components/pages/overview/portfolio-development/portfolio-development';
import { Regions } from '../../components/pages/overview/regions/regions';
import { dataService } from '../../services';
import { NoData } from '../../components/pages/overview/components/no-data/no-data';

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

export const OverviewPage: React.FC = () => {
    // REDUX
    const csWsFunctions = useSelector<RootState, ICsFunction[]>((state) => state.csFunctions.csWsFunctions as ICsFunction[]);
    const selectedWorkspace = useSelector<RootState, IWorkspace | undefined>((state) => state.appData.selectedWorkspace);

    // Memoized initial data map
    const initialDataMap = useMemo(() =>
        new Map<EVisualType, IOverviewFunctionElement[]>([
            [EVisualType.HISTORICAL_KEY_FIGURE_DEVELOPMENT, []],
            [EVisualType.KPI_COMPLEXITY, []],
            [EVisualType.KPI_PERFORMANCE, []],
            [EVisualType.PERFORMANCE_METRICS, []],
            [EVisualType.PORTFOLIO_DEVELOPMENT, []],
            [EVisualType.PRODUCT_FAMILIES, []],
            [EVisualType.REGIONS, []],
            [EVisualType.WORLD_MAP, []],
        ]),
        []
    );

    // STATE
    const [overviewFunction, setOverviewFunction] = useState<ICsFunction | undefined>(undefined);
    const [data, setData] = useState<Map<EVisualType, IOverviewFunctionElement[]>>(initialDataMap);
    const [isFunctionDataLoading, setIsFunctionDataLoading] = useState<boolean>(true);
    const [selectedFamily, setSelectedFamily] = useState<string>('Total');

    // Handler for family change
    const onFamilyChange = useCallback((selected_family: string): void => {
        setSelectedFamily((prev) => (prev === selected_family ? 'Total' : selected_family));
    }, []);

    // Fetch function data
    const getFunctionData = useCallback(async (overview_function: ICsFunction) => {
        if (!selectedWorkspace) {
            setIsFunctionDataLoading(false);
            setOverviewFunction(undefined);
            return;
        }
        setIsFunctionDataLoading(true);
        try {
            const overviewTableData: IOverviewFunctionElement[] = await dataService.getTableDataForWorkspace(
                selectedWorkspace.id,
                `${overview_function.function_label}_diagram`
            );
            if (overviewTableData.length === 1) {
                setOverviewFunction(undefined);
                setIsFunctionDataLoading(false);
                return;
            }
            // Reset data map
            const newData = new Map(initialDataMap);
            let isTotalFamily = false;
            const errorData: IOverviewFunctionElement[] = [];
            overviewTableData.forEach((element) => {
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
                }
            });
            if (errorData.length > 0) {
                // Log unknown visual types
                console.warn('Unknown visual types in overview data:', errorData);
            }
            setData(newData);
            if (isTotalFamily) {
                setSelectedFamily('Total');
            }
        } catch (error) {
            // Log error
            console.error('Failed to fetch overview function data:', error);
            setOverviewFunction(undefined);
        } finally {
            setIsFunctionDataLoading(false);
        }
    }, [selectedWorkspace, initialDataMap]);

    // Effect: Find overview function and fetch data
    useEffect(() => {
        setIsFunctionDataLoading(true);
        const overviewFunc = csWsFunctions.find((func) => func.csFunctionCategoryId === 9);
        setOverviewFunction(overviewFunc);
        if (overviewFunc) {
            getFunctionData(overviewFunc);
        } else {
            setIsFunctionDataLoading(false);
        }
    }, [csWsFunctions, getFunctionData]);

    return (
        <div className={styles['overview-page']}>
            <div className={styles['content']}>
                {isFunctionDataLoading ? (
                    <div className={styles['function-data-loading']}>
                        <div className={styles['text']}>LOADING...</div>
                    </div>
                ) : overviewFunction === undefined ? (
                    <NoData />
                ) : (
                    <div className={styles['function-data']}>
                        <KpiPerformance data={data.get(EVisualType.KPI_PERFORMANCE)!} />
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
                        <KpiComplexity data={data.get(EVisualType.KPI_COMPLEXITY)!} />
                        <PortfolioDevelopment data={data.get(EVisualType.PORTFOLIO_DEVELOPMENT)!} />
                    </div>
                )}
            </div>
        </div>
    );
};