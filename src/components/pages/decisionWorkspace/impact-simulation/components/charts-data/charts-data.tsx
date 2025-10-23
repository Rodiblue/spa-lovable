import React, { useCallback, useMemo, useState }  from 'react';
import styles from './charts-data.module.scss';
import { PerformanceImpactTable } from '../performance-impact-table/performance-impact-table';
import { IChart, IDiagram } from '../../../../../../models/impact-page/impactData';
import Tooltip from '../../../../../../components/templates/tooltip/tooltip';
import DataGrid, {
    Column, Selection
} from 'devextreme-react/data-grid';
import {
    Chart,
    Series,
    ArgumentAxis,
    Grid,
    ValueAxis,
    Animation,
    Label
} from 'devextreme-react/chart';
import PlusIcon from '../../../../../../assets/icons/plus-icon.svg?react';
import CheckCircleIcon from '../../../../../../assets/impact-page/charts-view/check-circle-icon.svg?react';
import CircleIcon from '../../../../../../assets/impact-page/charts-view/circle-icon.svg?react';
import CrosshairIcon from '../../../../../../assets/impact-page/charts-view/crosshair-icon.svg?react';
import { _t } from '../../../../../../localization';
import { IconButton } from '../../../../../templates/iconButton/iconButton';
import { ImpactChart } from './components/chart/impactChart';

interface IChartsDataProps {
    chartsData: IChart[];
    complexityImpactDiagrams: IDiagram[];
    complexityImpactTableData: any[];
}

export const ChartsData: React.FC<IChartsDataProps> = (props) => {
    type TooltipContent = { label: string; value: string };
    type TooltipPosition = { top: number; left: number };

    const [isTooltipHovered, setIsTooltipHovered] = useState<boolean>(false);
    const [tooltipContent, setTooltipContent] = useState<TooltipContent>({ label: '', value: '' });
    const [tooltipPosition, setTooltipPosition] = useState<TooltipPosition>({ top: 0, left: 0 });
    const [performanceCardIds, setPerformanceCardIds] = useState<number[]>([1, 2]);
    const [nextPerformanceCardId, setNextPerformanceCardId] = useState(3);

    const handleMouseMove = useCallback((content: TooltipContent, event: React.MouseEvent) => {
        const cursorX = event.clientX;
        const cursorY = event.clientY;
        const OFFSET_X = -80; // small offset to avoid cursor overlap
        const OFFSET_Y = -72;

        let left = cursorX + OFFSET_X;
        let top = cursorY + OFFSET_Y;

        if (!isTooltipHovered) { setIsTooltipHovered(true); }
        setTooltipContent(content);
        setTooltipPosition({ top, left });
    }, [isTooltipHovered]);

    const handleMouseLeave = useCallback(() => {
        setIsTooltipHovered(false);
    }, []);

    const handleAddPerformanceCard = useCallback((): void => {
        setPerformanceCardIds(prev => [...prev, nextPerformanceCardId]);
        setNextPerformanceCardId(prev => prev + 1);
    }, [nextPerformanceCardId]);

    const handleRemovePerformanceCard = useCallback((id: number): void => {
        setPerformanceCardIds(prev => prev.filter(cardId => cardId !== id));
    }, []);

    const cellTypeRender = (data: any) => {
        const rowLabel = data?.data?.['0'];
        if (rowLabel === 'Delta Percent') {
            return (
                <div style={{fontWeight: '600', color: '#0ED9A9'}}>{data.value}</div>
            );
        }
        return (
            <div style={{fontWeight: '600'}}>{data.value}</div>
        );
    };

    const cellHeaderRender = (data: any) => {
        const rowLabel = data?.data?.['0'];
        if (rowLabel === 'Impacted' || rowLabel === 'Before' || rowLabel === 'Delta Percent') {
            return (
                <div style={{fontWeight: '600'}}>{data.value}</div>
            );
        }
        return (
            <div>{data.value}</div>
        );
    };

    const performanceChart = useMemo(() => (
        props.chartsData.find((chart) => chart.category_name.toLowerCase() === "performance")
    ), [props.chartsData]);

    const renderPerformance = () => {
        if (performanceChart === undefined) { return null; }

        return (
            <div className={styles['performance-container']}>
                <div className={styles['performance-title']}>
                    <h5 className={styles['performance-title-text']}>{_t('performance_impact')}</h5>
                    <IconButton
                        buttonSize='XS'
                        icon={<PlusIcon/>}
                        onClick={handleAddPerformanceCard}
                        buttonStyle='primary'
                    />
                </div>
                <div className={styles['charts-tables-1']}>
                    {performanceCardIds.map((id) => (
                        <PerformanceImpactTable
                            key={id}
                            id={id}
                            onRemove={(id) => handleRemovePerformanceCard(id)}
                            performanceData={performanceChart}
                        />
                    ))}
                </div>
            </div>
        );
    };

    const opportunitiesPerformanceChart = useMemo(() => (
        props.chartsData.find((chart) => chart.category_name.toLowerCase() === "opportunities_performance")
    ), [props.chartsData]);

    const opportunitiesChart = useMemo(() => (
        props.chartsData.find((chart) => chart.category_name.toLowerCase() === "opportunities")
    ), [props.chartsData]);

    const renderOpportunities = () => {
        if (opportunitiesPerformanceChart === undefined || opportunitiesChart === undefined) {
            return null;
        }

        const opportunitiesPerformanceChartDiagrams = opportunitiesPerformanceChart.diagrams[0];
        const opportunitiesChartDiagrams = opportunitiesChart.diagrams[0];

        const getTooltipValue = ( absValue: number, percentage: number ): string => {
            return `${absValue} (${percentage}%)`;
        };

        return (
            <div className={styles['opportunities-container']}>
                <h2 className={styles['chart-name']}>Opportunities</h2>
                <div></div>
                <div className={styles['impact-stats']}>
                    {/* Stat Boxes */}
                    <div className={styles['stats-container']}>
                        <div className={styles['stats-before-after']}>
                            <div className={`${styles['stat-box']} ${styles['before']}`}>
                                <span>Before</span>
                                <h3>{opportunitiesPerformanceChartDiagrams.before}</h3>
                            </div>
                            <div className={`${styles['stat-box']} ${styles['after']}`}>
                                <span>After</span>
                                <h3>{opportunitiesPerformanceChartDiagrams.after}</h3>
                            </div>
                        </div>
                        <div className={styles['stats-impacted-phased-out']}>
                            <div className={`${styles['stat-box']} ${styles['impacted']}`}>
                                <span>Impacted</span>
                                <h3>{opportunitiesPerformanceChartDiagrams.impacted} ({(opportunitiesPerformanceChartDiagrams.impacted_percent*100).toFixed(2)}%)</h3>
                            </div>
                            <div className={`${styles['stat-box']} ${styles['phased-out']}`}>
                                <span>Phased Out</span>
                                <h3>{opportunitiesPerformanceChartDiagrams.phased_out} ({(opportunitiesPerformanceChartDiagrams.phased_out_percent*100).toFixed(2)}%)</h3>
                            </div>
                        </div>
                    </div>

                    {/* Progress Bars */}
                    <div className={styles['progress-bars']}>
                        <div className={styles['progress-bar']}>
                            <span className={styles['bar-label']}>Before</span>
                            <div className={styles['bar-container']}>
                                <div
                                    className={`${styles['bar']} ${styles['before-bar']}`}
                                    style={{ width: '100%' }}
                                    onMouseMove={(e) => handleMouseMove({ label: 'Before', value: getTooltipValue(opportunitiesChartDiagrams.before, 100) }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                                <span className={styles['percent']}>100.00%</span>
                            </div>
                        </div>
                        <div className={styles['progress-bar']}>
                            <span className={styles['bar-label']}>After</span>
                            <div className={styles['bar-container']}>
                                <div
                                    className={`${styles['bar']} ${styles['after-bar']}`}
                                    style={{ width: `${opportunitiesChartDiagrams.after_rel * 100}%` }}
                                    onMouseMove={(e) =>
                                        handleMouseMove({
                                            label: 'After',
                                            value: getTooltipValue(opportunitiesChartDiagrams.after, parseFloat((opportunitiesChartDiagrams.after_rel * 100).toFixed(2)))
                                        }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                                <span className={styles['percent']}>{(opportunitiesChartDiagrams.after_rel * 100).toFixed(2)}%</span>
                            </div>
                        </div>
                        <div className={styles['progress-bar']}>
                            <span className={styles['bar-label']}>Impacted</span>
                            <div className={styles['bar-container']}>
                                <div
                                    className={`${styles['bar']} ${styles['impacted-bar']}`}
                                    style={{ width: `${opportunitiesChartDiagrams.impacted_percent * 100}%` }}
                                    onMouseMove={(e) =>
                                        handleMouseMove({
                                            label: 'Impacted',
                                            value: getTooltipValue(opportunitiesChartDiagrams.impacted, parseFloat((opportunitiesChartDiagrams.impacted_percent * 100).toFixed(2)))
                                        }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                                <span className={styles['percent']}>{(opportunitiesChartDiagrams.impacted_percent * 100).toFixed(2)}%</span>
                            </div>
                        </div>
                        <div className={styles['progress-bar']}>
                            <span className={styles['bar-label']}>Phased Out</span>
                            <div className={styles['bar-container']}>
                            <div
                                className={`${styles['bar']} ${styles['phased-out-bar']}`}
                                style={{ width: `${opportunitiesChartDiagrams.phased_out_percent * 100}%` }}
                                onMouseMove={(e) =>
                                    handleMouseMove({
                                        label: 'Phased Out',
                                        value: getTooltipValue(opportunitiesChartDiagrams.phased_out, parseFloat((opportunitiesChartDiagrams.phased_out_percent * 100).toFixed(2)))
                                    }, e)}
                                onMouseLeave={handleMouseLeave}
                            />
                            <span className={styles['percent']}>{(opportunitiesChartDiagrams.phased_out_percent * 100).toFixed(2)}%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderOpenOpportunities = () => {
        if (opportunitiesPerformanceChart === undefined || opportunitiesChart === undefined) {
            return null;
        }

        const opportunitiesPerformanceChartDiagrams = opportunitiesPerformanceChart.diagrams[0];
        const opportunitiesChartDiagrams = opportunitiesChart.diagrams[0];

        return (
            <div className={styles['open-opportunities-container']}>
                <h5 className={styles['open-opportunities-title']}>Open Opportunities</h5>
                <div className={styles['open-opportunities-content']}>
                    <div className={styles['impact-summary-container']}>
                        <div className={`${styles['impact-summary-title']} h7`}>
                            Impact Summary
                        </div>
                        <div className={styles['impact-summary-content']}>
                            <div className={styles['before-vs-after-container']}>
                                <div className={styles['before-vs-after-title']}>
                                    <CheckCircleIcon/>
                                    <span className={`${styles['before-vs-after-title-text']} h7`}>Before vs After Analysis</span>                                    
                                </div>
                                <div className={styles['before-vs-after-content']}>
                                    <div className={`${styles['card']} ${styles['before']}`}>
                                        <div className={styles['card-title']}>
                                            <CircleIcon className={styles['card-title-icon-before']}/>
                                            <span className={`${styles['card-title-text']} ${styles['before']} h8`}>Before</span>
                                        </div>
                                        <h6 className={styles['card-content']}>{opportunitiesPerformanceChartDiagrams.before}</h6>
                                    </div>
                                    <div className={`${styles['card']} ${styles['after']}`}>
                                        <div className={styles['card-title']}>
                                            <CircleIcon className={styles['card-title-icon-after']}/>
                                            <span className={`${styles['card-title-text']} ${styles['after']} h8`}>After</span>
                                        </div>
                                        <h6 className={styles['card-content']}>{opportunitiesPerformanceChartDiagrams.after}</h6>
                                    </div>
                                </div>
                            </div>
                            <div className={styles['impact-breakdown-container']}>
                                <div className={styles['impact-breakdown-title']}>
                                    <CrosshairIcon/>
                                    <span className={`${styles['impact-breakdown-title-text']} h7`}>Impact Breakdown</span>                                    
                                </div>
                                <div className={styles['impact-breakdown-content']}>
                                    <div className={`${styles['card']} ${styles['impacted']}`}>
                                        <div className={styles['card-title']}>
                                            <CircleIcon className={styles['card-title-icon-impacted']}/>
                                            <span className={`${styles['card-title-text']} ${styles['impacted']} h8`}>Impacted</span>
                                        </div>
                                        <div className={styles['card-content']}>
                                            <h4 className={`${styles['card-content-number-absolute']} ${styles['impacted']}`}>{opportunitiesPerformanceChartDiagrams.impacted}</h4>
                                            <div className={`${styles['card-content-number-percentage']} ${styles['impacted']} h8`}>({(opportunitiesPerformanceChartDiagrams.impacted_percent*100).toFixed(2)}%)</div>
                                        </div>
                                    </div>
                                    <div className={`${styles['card']} ${styles['phased-out']}`}>
                                        <div className={styles['card-title']}>
                                            <CircleIcon className={styles['card-title-icon-phased-out']}/>
                                            <span className={`${styles['card-title-text']} ${styles['phased-out']} h8`}>Phased Out</span>
                                        </div>
                                        <div className={styles['card-content']}>
                                            <h4 className={`${styles['card-content-number-absolute']} ${styles['phased-out']}`}>{opportunitiesPerformanceChartDiagrams.phased_out}</h4>
                                            <div className={`${styles['card-content-number-percentage']} ${styles['phased-out']} h8`}>({(opportunitiesPerformanceChartDiagrams.phased_out_percent*100).toFixed(2)}%)</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles['progress-visualization-container']}>
                        <div className={`${styles['progress-visualization-title']} h7`}>
                            Progress Visualization
                        </div>
                        <div className={styles['progress-visualization-content']}>
                            {/* Before Progress Bar */}
                            <div className={`${styles['progress-bar-container']} ${styles['before']}`}>
                                <div className={styles['progress-bar-title']}>
                                    <CircleIcon className={styles['progress-bar-title-icon-before']}/>
                                    <span className={`${styles['progress-bar-title-text']} h7`}>Before</span>
                                </div>
                                <div 
                                    className={`${styles['progress-bar']} ${styles['before']}`}
                                    style={{ width: '100%' }}
                                    onMouseMove={(e) => handleMouseMove({ label: 'Before', value: getTooltipValue(opportunitiesChartDiagrams.before, 100) }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                            </div>
                            {/* After Progress Bar */}
                            <div className={`${styles['progress-bar-container']} ${styles['after']}`}>
                                <div className={styles['progress-bar-title']}>
                                    <CircleIcon className={styles['progress-bar-title-icon-after']}/>
                                    <span className={`${styles['progress-bar-title-text']} h7`}>After</span>
                                </div>
                                <div 
                                    className={`${styles['progress-bar']} ${styles['after']}`}
                                    style={{ width: `${opportunitiesChartDiagrams.after_rel * 100}%` }}
                                    onMouseMove={(e) =>
                                        handleMouseMove({
                                            label: 'After',
                                            value: getTooltipValue(opportunitiesChartDiagrams.after, parseFloat((opportunitiesChartDiagrams.after_rel * 100).toFixed(2)))
                                        }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                            </div>
                            {/* Impacted Progress Bar */}
                            <div className={`${styles['progress-bar-container']} ${styles['impacted']}`}>
                                <div className={styles['progress-bar-title']}>
                                    <CircleIcon className={styles['progress-bar-title-icon-impacted']}/>
                                    <span className={`${styles['progress-bar-title-text']} h7`}>Impacted</span>
                                </div>
                                <div 
                                    className={`${styles['progress-bar']} ${styles['impacted']}`}
                                    style={{ width: `${opportunitiesChartDiagrams.impacted_percent * 100}%` }}
                                    onMouseMove={(e) =>
                                        handleMouseMove({
                                            label: 'Impacted',
                                            value: getTooltipValue(opportunitiesChartDiagrams.impacted, parseFloat((opportunitiesChartDiagrams.impacted_percent * 100).toFixed(2)))
                                        }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                            </div>
                            {/* Phased Out Progress Bar */}
                            <div className={`${styles['progress-bar-container']} ${styles['phased-out']}`}>
                                <div className={styles['progress-bar-title']}>
                                    <CircleIcon className={styles['progress-bar-title-icon-phased-out']}/>
                                    <span className={`${styles['progress-bar-title-text']} h7`}>Phased Out</span>
                                </div>
                                <div 
                                    className={`${styles['progress-bar']} ${styles['phased-out']}`}
                                    style={{ width: `${opportunitiesChartDiagrams.phased_out_percent * 100}%` }}
                                    onMouseMove={(e) =>
                                        handleMouseMove({
                                            label: 'Phased Out',
                                            value: getTooltipValue(opportunitiesChartDiagrams.phased_out, parseFloat((opportunitiesChartDiagrams.phased_out_percent * 100).toFixed(2)))
                                        }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const complexityData = useMemo(() => (
        props.chartsData.find((chart) => chart.category_name.toLowerCase() === "complexity")
    ), [props.chartsData]);

    // Derived values for complexity section (must be top-level hooks to preserve order)
    const complexityDataDiagrams = complexityData?.diagrams ?? [];
    const complexityDataTableData = complexityData?.tableData ?? [] as any[];
    const dataPercentage = useMemo(() => (
        complexityDataDiagrams.map((item) => ({
            diagram_name: item.diagram_name,
            beforePercentage: 100
        }))
    ), [complexityDataDiagrams]);

    const numColumns = useMemo(() => (
        complexityDataTableData.length > 0 ? Object.keys(complexityDataTableData[0]).length : 0
    ), [complexityDataTableData]);

    const tableWidthPx = useMemo(() => (
        numColumns > 1 ? (numColumns - 1) * 120 + (numColumns - 2) * 40 + 110 : 0
    ), [numColumns]);

    const barsContainerWidthPx = useMemo(() => (
        numColumns > 1 ? (numColumns - 1) * 120 + (numColumns - 2) * 40 : 0
    ), [numColumns]);

    const renderComplexity = () => {
        if (complexityData === undefined) { return null; }

        const customizePercentageText = ( valueText: { value: number | string | Date; valueText: string } ): string => {
            return `${valueText.value}%` as string;
        };

        const getTooltipValue = ( value: number, comparedTo: number ): string => {
            return `${value} (${(value/comparedTo*100).toFixed(2)}%)`;
        };

        if (numColumns === 0) { return null; }

        return (
            <div className={styles['complexity-container']}>
                <div className={styles['complexity-title']}>
                    <h5 className={styles['complexity-title-text']}>{_t('complexity_impact')}</h5>
                    <div className={`${styles['complexity-title-subtitle']} h7`}>{_t('effects')}</div>
                </div>
                <div className={styles['big-chart-table-box']}>
                    <div className={styles['chart-information-container']}>
                        <div style={{height: '474px'}}></div>
                        <div className={styles['chart-grid']}>
                            <Chart id="chart-grid" dataSource={dataPercentage}
                                width={`calc(${tableWidthPx}px)`}
                                // className='big-chart'
                                height={'430px'}
                            >
                                <Series
                                    valueField="beforePercentage"
                                    argumentField="diagram_name"
                                    name="My impact"
                                    type="bar"
                                    showInLegend={false}
                                    color="transparent"
                                    barWidth={40}
                                    visible={true}
                                />
                                <Animation
                                    easing="linear"
                                    duration={1500}
                                    maxPointCountSupported={100}
                                />
                                <ArgumentAxis
                                    visible={true}
                                    tick={{visible: false}}
                                >
                                    <Grid visible={false} />
                                    <Label visible={false}></Label>
                                </ArgumentAxis>
                                <ValueAxis
                                    visible={true}
                                    tick={{visible: false}}
                                >
                                    <Label customizeText={customizePercentageText}/>
                                    <Grid visible={true}/>
                                </ValueAxis>
                            </Chart>
                        </div>
                        <div className={styles['progress-bars-container']}
                            style={{width: `calc(${barsContainerWidthPx}px)`}}
                        >
                            {complexityDataDiagrams.map((diagram: IDiagram, index: number) => (
                                <div key={index} className={styles['progress-bars']}>
                                    <div className={styles['progress-bars-block']}>
                                        <div className={styles['bar-container']}>
                                            <div
                                                className={`${styles['bar']} ${styles['before-bar']}`}
                                                style={{ height: "100%" }}
                                                onMouseMove={(e) => handleMouseMove({ label: 'Before', value: getTooltipValue(diagram.before, diagram.before) }, e)}
                                                onMouseLeave={handleMouseLeave}
                                            />
                                        </div>
                                        <div className={styles['bar-container']}>
                                            <div
                                                className={`${styles['bar']} ${styles['after-bar']}`}
                                                style={{ height: `${diagram.after / diagram.before * 100}%` }}
                                                onMouseMove={(e) => handleMouseMove({ label: 'After', value: getTooltipValue(diagram.after, diagram.before) }, e)}
                                                onMouseLeave={handleMouseLeave}
                                            />
                                        </div>
                                        <div className={styles['bar-container']}>
                                            <div
                                                className={`${styles['bar']} ${styles['impacted-bar']}`}
                                                style={{ height: `${diagram.impacted / diagram.before * 100}%` }}
                                                onMouseMove={(e) => handleMouseMove({ label: 'Impacted', value: getTooltipValue(diagram.impacted, diagram.before) }, e)}
                                                onMouseLeave={handleMouseLeave}
                                            />
                                        </div>
                                        <div className={styles['bar-container']}>
                                            <div
                                                className={`${styles['bar']} ${styles['phased-out-bar']}`}
                                                style={{ height: `${diagram.phased_out / diagram.before * 100}%` }}
                                                onMouseMove={(e) => handleMouseMove({ label: 'Phased out', value: getTooltipValue(diagram.phased_out, diagram.before) }, e)}
                                                onMouseLeave={handleMouseLeave}
                                            />
                                        </div>
                                    </div>
                                    <div className={styles['bars-label']}>{diagram.diagram_name}</div>
                                </div>
                            ))}
                        </div>
                        <DataGrid className='data-grid'
                            id='dataGrid'
                            dataSource={complexityDataTableData}
                            showBorders={false}
                            columnAutoWidth={true}
                            showColumnLines={false}
                            showRowLines={false}
                            showColumnHeaders={false}
                            width={`calc(${tableWidthPx}px)`}
                        >
                            <Selection mode="none"/>
                            <Column
                                width={'130px'}
                                caption='Name'
                                dataField="0"
                                cellRender={cellTypeRender}
                                alignment="left"
                            ></Column>
                            {Object.keys(complexityDataTableData[0]).map((_keyIndex: any, index: number) => {
                                if (index === 0) { return null; }
                                return (
                                    <Column
                                        key={index}
                                        caption={`${index}`}
                                        dataField={`${index}`}
                                        cellRender={cellHeaderRender}
                                        alignment="center"
                                        width={'max'}
                                    ></Column>
                                );
                            })}
                        </DataGrid>
                    </div>
                    <div className={styles['shadow-line']}></div>
                </div>
            </div>
        );
    };

    const renderComplexity2 = () => {
        if (complexityData === undefined) { return null; }

        if (numColumns === 0) { return null; }

        return (
            <div className={styles['complexity-container']}>
                <div className={styles['complexity-title']}>
                    <h5 className={styles['complexity-title-text']}>{_t('complexity_impact')}</h5>
                    <div className={`${styles['complexity-title-subtitle']} h7`}>{_t('effects')}</div>
                </div>
                <div className={styles['chart-row']}>
                    <ImpactChart
                        data={complexityDataDiagrams}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    />
                </div>
            </div>
        );
    };

    const renderComplexityMetrics = () => {
        const headerRow: Record<string, any> | undefined = complexityDataTableData[0];
        const dataRows: any[] = complexityDataTableData.length > 0 ? complexityDataTableData.slice(1) : [];
        return (
            <div className={styles['complexity-metrics-container']}>
                <div className={styles['content-container']}>
                    <div className={styles['metrics-table-container']}>
                        {complexityDataTableData.length === 0 ? (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>No data available for the selected category.</div>
                        ) : (
                            <DataGrid
                                id="complexity-metrics-table"
                                className={styles['metrics-table']}
                                dataSource={dataRows}
                                showBorders={true}
                                columnAutoWidth={true}
                                showColumnLines={false}
                                showRowLines={true}
                                showColumnHeaders={true}
                                height={'100%'}
                            >
                                <Selection mode="none" />
                                <Column
                                    width={'130px'}
                                    caption={(headerRow && headerRow['0']) ? headerRow['0'] : 'Metrics'}
                                    dataField="0"
                                    cellRender={cellTypeRender}
                                    alignment="left"
                                ></Column>
                                {Object.keys(complexityDataTableData[0]).map((_keyIndex: any, index: number) => {
                                    if (index === 0) { return null; }
                                    return (
                                        <Column
                                            key={index}
                                            caption={headerRow && headerRow[`${index}`] ? headerRow[`${index}`] : `${index}`}
                                            dataField={`${index}`}
                                            cellRender={cellHeaderRender}
                                            alignment="center"
                                            width={'max'}
                                        ></Column>
                                    );
                                })}
                            </DataGrid>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    // Removed manual chart refresh - DevExtreme Chart automatically updates when dataSource changes
    // React.useEffect(() => {
    //     // Use a timeout to ensure the chart is fully rendered before trying to refresh
    //     const timeoutId = setTimeout(() => {
    //         if (chartRef.current) {
    //             try {
    //                 // DevExtreme Chart ref structure: chartRef.current.instance
    //                 const chartInstance = chartRef.current.instance;
    //                 if (chartInstance && typeof chartInstance.refresh === 'function') {
    //                     chartInstance.refresh();
    //                 }
    //             } catch (error) {
    //                 console.warn('Chart refresh failed:', error);
    //             }
    //         }
    //     }, 100);

    //     return () => clearTimeout(timeoutId);
    // }, [props.chartsData, props.complexityImpactDiagrams]);

    return (
        <div className={styles['impact-charts-container']}>
            {renderPerformance()}
            {renderOpportunities()}
            {renderComplexity()}
            {renderOpenOpportunities()}
            {renderComplexity2()}
            {renderComplexityMetrics()}
            <Tooltip content={tooltipContent} visible={isTooltipHovered} position={tooltipPosition} />
        </div>
    );
};