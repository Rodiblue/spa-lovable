import React, { useState }  from 'react';
import './charts-data.scss';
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
import { MynrButton } from '../../../../../../components/templates/mynrButton/mynrButton';
import PlusIcon from '../../../../../../assets/icons/plusIcon.svg?react';

interface IChartsDataProps {
    chartsData: IChart[];
    complexityImpactDiagrams: IDiagram[];
    complexityImpactTableData: any[];
}

export const ChartsData: React.FC<IChartsDataProps> = (props) => {
    const [isTooltipHovered, setIsTooltipHovered] = useState<boolean>(false);
    const [tooltipContent, setTooltipContent] = useState<{ label: string; value: string; }>({ label: '', value: '' });
    const [tooltipPosition, setTooltipPosition] = useState<{ top: number; left: number; }>({ top: 0, left: 0 });
    const [performanceCardIds, setPerformanceCardIds] = useState<number[]>([1, 2]);
    const [nextPerformanceCardId, setNextPerformanceCardId] = useState(3);

    const handleMouseMove = (content: { label: string; value: string; }, event: React.MouseEvent) => {
        const position = { top: event.clientY - 90, left: event.clientX - 135 };
        if (!isTooltipHovered) { setIsTooltipHovered(true); }
        setTooltipContent(content);
        setTooltipPosition(position);
    };

    const handleMouseLeave = () => {
        setIsTooltipHovered(false);
    };

    const handleAddPerformanceCard = (): void => {
        setPerformanceCardIds([...performanceCardIds, nextPerformanceCardId]);
        setNextPerformanceCardId(nextPerformanceCardId + 1);
    };

    const handleRemovePerformanceCard = (id: number): void => {
        setPerformanceCardIds(performanceCardIds.filter(cardId => cardId !== id));
    };

    const cellTypeRender = (data: any) => {
        if (data.rowIndex === 5) {
            return (
                <div style={{fontWeight: '600', color: '#0ED9A9'}}>{data.value}</div>
            );
        }
        else {
            return (
                <div style={{fontWeight: '600'}}>{data.value}</div>
            );
        }
    };

    const cellHeaderRender = (data: any) => {
        if (data.rowIndex === 0 || data.rowIndex === 3 || data.rowIndex === 5) {
            return (
                <div style={{fontWeight: '600'}}>{data.value}</div>
            );
        }
        else {
            return (
                <div>{data.value}</div>
            );
        }
    };

    const renderPerformance = () => {
        const performanceChart = props.chartsData.find((chart) => chart.category_name.toLowerCase() === "performance");

        if (performanceChart === undefined) { return; }

        const moreCardAddable = true;

        return (
            <>
                <div className='performance-title'>
                    <h2 className='performance-title-text'>Performance</h2>
                    <div>
                        <MynrButton
                            icon={<PlusIcon/>} 
                            onClick={handleAddPerformanceCard}
                            buttonStyle='tertiary'
                        />
                    </div>
                </div>
                <div className='charts-tables-1'>
                    {performanceCardIds.map((id) => (
                        <PerformanceImpactTable
                            key={id}
                            id={id}
                            onRemove={(id) => handleRemovePerformanceCard(id)}
                            performanceData={performanceChart}
                        />
                    ))}
                    {moreCardAddable &&
                        <div className='add-performance-card-hint'>
                            <MynrButton
                                icon={<PlusIcon/>} 
                                onClick={handleAddPerformanceCard}
                                buttonStyle='tertiary'
                            />
                            You can add performance card
                        </div>
                    }
                </div>
            </>
        );
    };

    const renderOpportunities = () => {
        const opportunitiesPerformanceChart = props.chartsData.find((chart) => chart.category_name.toLowerCase() === "opportunities_performance");
        const opportunitiesChart = props.chartsData.find((chart) => chart.category_name.toLowerCase() === "opportunities");

        if (opportunitiesPerformanceChart === undefined || opportunitiesChart === undefined) {
            return;
        }

        const opportunitiesPerformanceChartDiagrams = opportunitiesPerformanceChart.diagrams[0];
        const opportunitiesChartDiagrams = opportunitiesChart.diagrams[0];

        const getTooltipValue = ( absValue: number, percentage: number ): string => {
            return `${absValue} (${percentage}%)`;
        };

        return (
            <>
                <h2 className='chart-name'>Opportunities</h2>
                <div></div>
                <div className="impact-stats">
                    {/* Stat Boxes */}
                    <div className="stats-container">
                        <div className="stats-before-after">
                            <div className="stat-box before">
                                <span>Before</span>
                                <h3>{opportunitiesPerformanceChartDiagrams.before}</h3>
                            </div>
                            <div className="stat-box after">
                                <span>After</span>
                                <h3>{opportunitiesPerformanceChartDiagrams.after}</h3>
                            </div>
                        </div>
                        <div className="stats-impacted-phased-out">
                            <div className="stat-box impacted">
                                <span>Impacted</span>
                                <h3>{opportunitiesPerformanceChartDiagrams.impacted} ({(opportunitiesPerformanceChartDiagrams.impacted_percent*100).toFixed(2)}%)</h3>
                            </div>
                            <div className="stat-box phased-out">
                                <span>Phased Out</span>
                                <h3>{opportunitiesPerformanceChartDiagrams.phased_out} ({(opportunitiesPerformanceChartDiagrams.phased_out_percent*100).toFixed(2)}%)</h3>
                            </div>
                        </div>
                    </div>

                    {/* Progress Bars */}
                    <div className="progress-bars">
                        <div className="progress-bar">
                            <span className="bar-label">Before</span>
                            <div className="bar-container">
                                <div
                                    className="bar before-bar"
                                    style={{ width: '100%' }}
                                    onMouseMove={(e) => handleMouseMove({ label: 'Before', value: getTooltipValue(opportunitiesChartDiagrams.before, 100) }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                                <span className="percent">100.00%</span>
                            </div>
                        </div>
                        <div className="progress-bar">
                            <span className="bar-label">After</span>
                            <div className="bar-container">
                                <div
                                    className="bar after-bar"
                                    style={{ width: `${opportunitiesChartDiagrams.after_rel * 100}%` }}
                                    onMouseMove={(e) =>
                                        handleMouseMove({
                                            label: 'After',
                                            value: getTooltipValue(opportunitiesChartDiagrams.after, parseFloat((opportunitiesChartDiagrams.after_rel * 100).toFixed(2)))
                                        }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                                <span className="percent">{(opportunitiesChartDiagrams.after_rel * 100).toFixed(2)}%</span>
                            </div>
                        </div>
                        <div className="progress-bar">
                            <span className="bar-label">Impacted</span>
                            <div className="bar-container">
                                <div
                                    className="bar impacted-bar"
                                    style={{ width: `${opportunitiesChartDiagrams.impacted_percent * 100}%` }}
                                    onMouseMove={(e) =>
                                        handleMouseMove({
                                            label: 'Impacted',
                                            value: getTooltipValue(opportunitiesChartDiagrams.impacted, parseFloat((opportunitiesChartDiagrams.impacted_percent * 100).toFixed(2)))
                                        }, e)}
                                    onMouseLeave={handleMouseLeave}
                                />
                                <span className="percent">{(opportunitiesChartDiagrams.impacted_percent * 100).toFixed(2)}%</span>
                            </div>
                        </div>
                        <div className="progress-bar">
                            <span className="bar-label">Phased Out</span>
                            <div className="bar-container">
                            <div
                                className="bar phased-out-bar"
                                style={{ width: `${opportunitiesChartDiagrams.phased_out_percent * 100}%` }}
                                onMouseMove={(e) =>
                                    handleMouseMove({
                                        label: 'Phased Out',
                                        value: getTooltipValue(opportunitiesChartDiagrams.phased_out, parseFloat((opportunitiesChartDiagrams.phased_out_percent * 100).toFixed(2)))
                                    }, e)}
                                onMouseLeave={handleMouseLeave}
                            />
                            <span className="percent">{(opportunitiesChartDiagrams.phased_out_percent * 100).toFixed(2)}%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    };

    const renderComplexity = () => {
        const complexityData = props.chartsData.find((chart) => chart.category_name.toLowerCase() === "complexity");

        if (complexityData === undefined) { return; }

        const complexityDataDiagrams = complexityData.diagrams;
        const complexityDataTableData = complexityData.tableData;

        const dataPercentage = complexityDataDiagrams.map((item) => {
            return {
                diagram_name: item.diagram_name,
                beforePercentage: 100
            };
        });

        const customizePercentageText = ( valueText: any ): string => {
            return `${valueText.value}%`;
        };

        const getTooltipValue = ( value: number, comparedTo: number ): string => {
            return `${value} (${(value/comparedTo*100).toFixed(2)}%)`;
        };

        return (
            <>
                <h2 className='chart-name'>Complexity</h2>
                <div className='big-chart-table-box'>
                    <div className='chart-information-container'
                    >
                        <div style={{height: '474px'}}></div>
                        <div className='chart-grid'>
                            <Chart id="chart-grid" dataSource={dataPercentage}
                                width={`calc(${(Object.keys(complexityDataTableData[0]).length - 1) * 120 + (Object.keys(complexityDataTableData[0]).length - 2) * 40 + 110}px)`}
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
                        <div className="progress-bars-container"
                            style={{width: `calc(${(Object.keys(complexityDataTableData[0]).length - 1) * 120 + (Object.keys(complexityDataTableData[0]).length - 2) * 40}px)`}}
                        >
                            {complexityDataDiagrams.map((diagram: IDiagram, index: number) => (
                                <div key={index} className="progress-bars">
                                    <div className="progress-bars-block">
                                        <div className="bar-container">
                                            <div
                                                className="bar before-bar"
                                                style={{ height: "100%" }}
                                                onMouseMove={(e) => handleMouseMove({ label: 'Before', value: getTooltipValue(diagram.before, diagram.before) }, e)}
                                                onMouseLeave={handleMouseLeave}
                                            />
                                        </div>
                                        <div className="bar-container">
                                            <div
                                                className="bar after-bar"
                                                style={{ height: `${diagram.after / diagram.before * 100}%` }}
                                                onMouseMove={(e) => handleMouseMove({ label: 'After', value: getTooltipValue(diagram.after, diagram.before) }, e)}
                                                onMouseLeave={handleMouseLeave}
                                            />
                                        </div>
                                        <div className="bar-container">
                                            <div
                                                className="bar impacted-bar"
                                                style={{ height: `${diagram.impacted / diagram.before * 100}%` }}
                                                onMouseMove={(e) => handleMouseMove({ label: 'Impacted', value: getTooltipValue(diagram.impacted, diagram.before) }, e)}
                                                onMouseLeave={handleMouseLeave}
                                            />
                                        </div>
                                        <div className="bar-container">
                                            <div
                                                className="bar phased-out-bar"
                                                style={{ height: `${diagram.phased_out / diagram.before * 100}%` }}
                                                onMouseMove={(e) => handleMouseMove({ label: 'Phased out', value: getTooltipValue(diagram.phased_out, diagram.before) }, e)}
                                                onMouseLeave={handleMouseLeave}
                                            />
                                        </div>
                                    </div>
                                    <div className="bars-label">{diagram.diagram_name}</div>
                                </div>
                            ))}
                        </div>
                        <DataGrid className='data-grid'
                            id='dataGrid'
                            dataSource={complexityDataTableData}
                            keyExpr="_uuid"
                            showBorders={false}
                            columnAutoWidth={true}
                            showColumnLines={false}
                            showRowLines={false}
                            showColumnHeaders={false}
                            width={`calc(${(Object.keys(complexityDataTableData[0]).length - 1) * 120 + (Object.keys(complexityDataTableData[0]).length - 2) * 40 + 110}px)`}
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
                                if (index !== 0) {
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
                                }
                            })}
                        </DataGrid>
                    </div>
                    <div className='shadow-line'></div>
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
        <div className='impact-charts-container'>
            {renderPerformance()}
            {renderOpportunities()}
            {renderComplexity()}
            <Tooltip content={tooltipContent} visible={isTooltipHovered} position={tooltipPosition} />
        </div>
    );
};