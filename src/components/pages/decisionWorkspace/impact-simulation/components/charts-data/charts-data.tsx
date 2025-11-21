import React, { useCallback, useMemo, useState }  from 'react';
import styles from './charts-data.module.scss';
import { PerformanceImpactTable } from '../performance-impact-table/performance-impact-table';
import { IChart, IDiagram } from '../../../../../../models/impact-page/impactData';
import Tooltip from '../../../../../../components/templates/tooltip/tooltip';
import DataGrid, {
    Column, Selection
} from 'devextreme-react/data-grid';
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
    const [selectedColumnIndex, setSelectedColumnIndex] = useState<number | null>(null);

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

    const handleBarClick = useCallback((diagramIndex: number) => {
        // Column index is diagram index + 1 (since column 0 is "Metrics")
        setSelectedColumnIndex(diagramIndex + 1);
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

    const cellHeaderRender = (data: any, isSelected: boolean = false) => {
        const rowLabel = data?.data?.['0'];
        const fontWeight = isSelected ? '700' : (rowLabel === 'Impacted' || rowLabel === 'Before' || rowLabel === 'Delta Percent' ? '600' : '400');
        return (
            <div style={{fontWeight}}>{data.value}</div>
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
                    <button
                        type="button"
                        className={styles['add-performance-card']}
                        onClick={handleAddPerformanceCard}
                        aria-label={_t('add_performance_card')}
                    >
                        <IconButton
                            buttonSize='medium'
                            icon={<PlusIcon/>}
                            onClick={() => undefined}
                            buttonStyle='tertiary'
                            className={styles['add-performance-card-icon-button']}
                            as='div'
                        />
                    </button>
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

    const renderOpenOpportunities = () => {
        if (opportunitiesPerformanceChart === undefined || opportunitiesChart === undefined) {
            return null;
        }

        const opportunitiesPerformanceChartDiagrams = opportunitiesPerformanceChart.diagrams[0];
        const opportunitiesChartDiagrams = opportunitiesChart.diagrams[0];

        const getTooltipValue = ( absValue: number, percentage: number ): string => {
            return `${absValue} (${percentage}%)`;
        };

        return (
            <div className={styles['open-opportunities-container']}>
                <h5 className={styles['open-opportunities-title']}>{_t('open_opportunities')}</h5>
                <div className={styles['open-opportunities-content']}>
                    <div className={styles['impact-summary-container']}>
                        <div className={`${styles['impact-summary-title']} h7`}>
                            {_t('impact_summary')}
                        </div>
                        <div className={styles['impact-summary-content']}>
                            <div className={styles['before-vs-after-container']}>
                                <div className={styles['before-vs-after-title']}>
                                    <CheckCircleIcon/>
                                    <span className={`${styles['before-vs-after-title-text']} h7`}>{_t('before_vs_after_analysis')}</span>                                    
                                </div>
                                <div className={styles['before-vs-after-content']}>
                                    <div className={`${styles['card']} ${styles['before']}`}>
                                        <div className={styles['card-title']}>
                                            <CircleIcon className={styles['card-title-icon-before']}/>
                                            <span className={`${styles['card-title-text']} ${styles['before']} h8`}>{_t('before')}</span>
                                        </div>
                                        <h6 className={styles['card-content']}>{opportunitiesPerformanceChartDiagrams.before}</h6>
                                    </div>
                                    <div className={`${styles['card']} ${styles['after']}`}>
                                        <div className={styles['card-title']}>
                                            <CircleIcon className={styles['card-title-icon-after']}/>
                                            <span className={`${styles['card-title-text']} ${styles['after']} h8`}>{_t('after')}</span>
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
                                            <span className={`${styles['card-title-text']} ${styles['impacted']} h8`}>{_t('impacted')}</span>
                                        </div>
                                        <div className={styles['card-content']}>
                                            <h4 className={`${styles['card-content-number-absolute']} ${styles['impacted']}`}>{opportunitiesPerformanceChartDiagrams.impacted}</h4>
                                            <div className={`${styles['card-content-number-percentage']} ${styles['impacted']} h8`}>({(opportunitiesPerformanceChartDiagrams.impacted_percent*100).toFixed(2)}%)</div>
                                        </div>
                                    </div>
                                    <div className={`${styles['card']} ${styles['phased-out']}`}>
                                        <div className={styles['card-title']}>
                                            <CircleIcon className={styles['card-title-icon-phased-out']}/>
                                            <span className={`${styles['card-title-text']} ${styles['phased-out']} h8`}>{_t('phased_out')}</span>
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
                            {_t('progress_visualization')}
                        </div>
                        <div className={styles['progress-visualization-content']}>
                            {/* Before Progress Bar */}
                            <div className={`${styles['progress-bar-container']} ${styles['before']}`}>
                                <div className={styles['progress-bar-title']}>
                                    <CircleIcon className={styles['progress-bar-title-icon-before']}/>
                                    <span className={`${styles['progress-bar-title-text']} h7`}>{_t('before')}</span>
                                </div>
                                <div className={styles['progress-bar-wrapper']}>
                                    <div className={styles['progress-bar-background']} />
                                    <div 
                                        className={`${styles['progress-bar']} ${styles['before']}`}
                                        style={{ width: '100%' }}
                                        onMouseMove={(e) => handleMouseMove({ label: _t('before'), value: getTooltipValue(opportunitiesChartDiagrams.before, 100) }, e)}
                                        onMouseLeave={handleMouseLeave}
                                    />
                                </div>
                            </div>
                            {/* After Progress Bar */}
                            <div className={`${styles['progress-bar-container']} ${styles['after']}`}>
                                <div className={styles['progress-bar-title']}>
                                    <CircleIcon className={styles['progress-bar-title-icon-after']}/>
                                    <span className={`${styles['progress-bar-title-text']} h7`}>{_t('after')}</span>
                                </div>
                                <div className={styles['progress-bar-wrapper']}>
                                    <div className={styles['progress-bar-background']} />
                                    <div 
                                        className={`${styles['progress-bar']} ${styles['after']}`}
                                        style={{ width: `${opportunitiesChartDiagrams.after_rel * 100}%` }}
                                        onMouseMove={(e) =>
                                            handleMouseMove({
                                                label: _t('after'),
                                                value: getTooltipValue(opportunitiesChartDiagrams.after, parseFloat((opportunitiesChartDiagrams.after_rel * 100).toFixed(2)))
                                            }, e)}
                                        onMouseLeave={handleMouseLeave}
                                    />
                                </div>
                            </div>
                            {/* Impacted Progress Bar */}
                            <div className={`${styles['progress-bar-container']} ${styles['impacted']}`}>
                                <div className={styles['progress-bar-title']}>
                                    <CircleIcon className={styles['progress-bar-title-icon-impacted']}/>
                                    <span className={`${styles['progress-bar-title-text']} h7`}>{_t('impacted')}</span>
                                </div>
                                <div className={styles['progress-bar-wrapper']}>
                                    <div className={styles['progress-bar-background']} />
                                    <div 
                                        className={`${styles['progress-bar']} ${styles['impacted']}`}
                                        style={{ width: `${opportunitiesChartDiagrams.impacted_percent * 100}%` }}
                                        onMouseMove={(e) =>
                                            handleMouseMove({
                                                label: _t('impacted'),
                                                value: getTooltipValue(opportunitiesChartDiagrams.impacted, parseFloat((opportunitiesChartDiagrams.impacted_percent * 100).toFixed(2)))
                                            }, e)}
                                        onMouseLeave={handleMouseLeave}
                                    />
                                </div>
                            </div>
                            {/* Phased Out Progress Bar */}
                            <div className={`${styles['progress-bar-container']} ${styles['phased-out']}`}>
                                <div className={styles['progress-bar-title']}>
                                    <CircleIcon className={styles['progress-bar-title-icon-phased-out']}/>
                                    <span className={`${styles['progress-bar-title-text']} h7`}>{_t('phased_out')}</span>
                                </div>
                                <div className={styles['progress-bar-wrapper']}>
                                    <div className={styles['progress-bar-background']} />
                                    <div 
                                        className={`${styles['progress-bar']} ${styles['phased-out']}`}
                                        style={{ width: `${opportunitiesChartDiagrams.phased_out_percent * 100}%` }}
                                        onMouseMove={(e) =>
                                            handleMouseMove({
                                                label: _t('phased_out'),
                                                value: getTooltipValue(opportunitiesChartDiagrams.phased_out, parseFloat((opportunitiesChartDiagrams.phased_out_percent * 100).toFixed(2)))
                                            }, e)}
                                        onMouseLeave={handleMouseLeave}
                                    />
                                </div>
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

    const numColumns = useMemo(() => (
        complexityDataTableData.length > 0 ? Object.keys(complexityDataTableData[0]).length : 0
    ), [complexityDataTableData]);

    const renderComplexity = () => {
        if (complexityData === undefined) { return null; }

        if (numColumns === 0) { return null; }

        const headerRow: Record<string, any> | undefined = complexityDataTableData[0];
        const dataRows: any[] = complexityDataTableData.length > 0 ? complexityDataTableData.slice(1) : [];

        return (
            <>
                <div className={styles['complexity-container']}>
                    <div className={styles['complexity-title']}>
                        <h6 className={styles['complexity-title-text']}>{_t('complexity_impact')}</h6>
                        <div className={`${styles['complexity-title-subtitle']} h7`}>{_t('effects')}</div>
                    </div>
                    <div className={styles['chart-row']}>
                        <ImpactChart
                            data={complexityDataDiagrams}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            onBarClick={handleBarClick}
                            selectedDiagramIndex={selectedColumnIndex !== null ? selectedColumnIndex - 1 : null}
                        />
                    </div>
                    <div className={styles['complexity-metrics-container']}>
                        <div className={styles['content-container']}>
                            <div className={styles['metrics-table-container']}>
                                {complexityDataTableData.length === 0 ? (
                                    <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>{_t('no_data_available_category')}</div>
                                ) : (
                                    <DataGrid
                                        id="complexity-metrics-table"
                                        className={styles['metrics-table']}
                                        dataSource={dataRows}
                                        showBorders={true}
                                        columnAutoWidth={true}
                                        showColumnLines={false}
                                        showRowLines={false}
                                        showColumnHeaders={true}
                                        height={'100%'}
                                    >
                                        <Selection mode="none" />
                                        <Column
                                            width={'130px'}
                                            caption={(headerRow && headerRow['0']) ? headerRow['0'] : _t('metrics')}
                                            dataField="0"
                                            cellRender={cellTypeRender}
                                            alignment="left"
                                        ></Column>
                                        {Object.keys(complexityDataTableData[0]).map((_keyIndex: any, index: number) => {
                                            if (index === 0) { return null; }
                                            const isSelected = selectedColumnIndex === index;
                                            return (
                                                <Column
                                                    key={index}
                                                    caption={headerRow && headerRow[`${index}`] ? headerRow[`${index}`] : `${index}`}
                                                    dataField={`${index}`}
                                                    cellRender={(data: any) => cellHeaderRender(data, isSelected)}
                                                    alignment="center"
                                                    width={'max'}
                                                    cssClass={isSelected ? 'selected-column' : ''}
                                                ></Column>
                                            );
                                        })}
                                    </DataGrid>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                
            </>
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
            {renderOpenOpportunities()}
            {renderComplexity()}
            <Tooltip content={tooltipContent} visible={isTooltipHovered} position={tooltipPosition} />
        </div>
    );
};