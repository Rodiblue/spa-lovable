import React from 'react';
import './performance-impact-table.scss';
import { IChart, IDiagram } from '../../../../../../models/impact-page/impactData';
import { ImpactSelectBox } from './impactSelectBox';
import CircularProgressBar from './circularProgressBar/circularProgressBar';
import { MynrButton } from '../../../../../templates/mynrButton/mynrButton';
import MinusIcon from '../../../../../../assets/icons/minusIcon.svg?react';

interface IPerformanceImpactTableProps {
    performanceData: IChart;
    id: number;
    onRemove: (id: number) => void;
}

export const PerformanceImpactTable: React.FC<IPerformanceImpactTableProps> = (props) => {
    const [selectedChartsData, setSelectedChartsData] = React.useState<IDiagram | undefined>(undefined);
    const [selectedChartDataBefore, setSelectedChartDataBefore] = React.useState<string>('');
    const [selectedChartDataAfter, setSelectedChartDataAfter] = React.useState<string>('');

    const addSeparator = (lineNumber: number, setMethod: Function) => {
        let counterAfter: number = lineNumber.toFixed(0).length % 3;
        if (counterAfter !== 0) {
            counterAfter = 3 - counterAfter;
        }
        let selectedChartDataAfterString: string = lineNumber.toFixed(0).toString() ;
        let newSelectedChartDataAfter: string = '';
        for (let i: number = 0; i < selectedChartDataAfterString.length; ++i) {
            if (counterAfter === 3) {
                newSelectedChartDataAfter = newSelectedChartDataAfter + ',';
                counterAfter = 0;
            }
            newSelectedChartDataAfter = newSelectedChartDataAfter + selectedChartDataAfterString[i];
            counterAfter++;
        }
        setMethod(newSelectedChartDataAfter);
    }

    const selectChartsData = (diagram: IDiagram) => {
        setSelectedChartsData(diagram);
        addSeparator(diagram.after, setSelectedChartDataAfter);
        addSeparator(diagram.before, setSelectedChartDataBefore);
    };

    React.useEffect(() => {
        if (selectedChartsData !== undefined) {
            const diagram: IDiagram = props.performanceData.diagrams.find((diagramOne: IDiagram) => diagramOne.diagram_name === selectedChartsData.diagram_name)!;
            setSelectedChartsData(diagram);
            addSeparator(diagram.after, setSelectedChartDataAfter);
            addSeparator(diagram.before, setSelectedChartDataBefore);
        }
    }, [props.performanceData])

    return (
        <>
            <div className='chart' id='chart-543'>
                <div className='select-section'>
                    <div className='select-section-title'>
                        <div className='text-0912389345'>{selectedChartsData !== undefined ? 'Change' : 'Select'} Measure</div>
                        {props.id > 1 &&
                            <MynrButton
                                icon={<MinusIcon/>}
                                onClick={(e) => props.onRemove(props.id)}
                                buttonStyle='tertiary'
                            />
                        }
                    </div>
                    <div className='select-measure'>
                        <ImpactSelectBox
                            elements={props.performanceData.diagrams}
                            getValue={(diagram: IDiagram) => diagram.diagram_name}
                            getLabel={(diagram: IDiagram) => diagram.diagram_name}
                            onChange={(diagram: IDiagram) => selectChartsData(diagram)}
                        />
                        <div className='financial-impact-percents'>
                            {selectedChartsData !== undefined ? (selectedChartsData.delta_percent * 100).toFixed(2) : '0.00'} %
                        </div>
                    </div>
                </div>
                {selectedChartsData === undefined
                    ? null
                    :
                    <div className='impact-data'>
                        <div className='numerical-impact-data'>
                            <div className='numerical-impact-data-top'>
                                <div className='before-block'>
                                    <div className='before-content'>
                                        <div>Before</div>
                                        <div>{selectedChartDataBefore}</div>
                                    </div>
                                </div>
                                <div className='after-block'>
                                    <div className='after-content'>
                                        <div>After</div>
                                        <div>{selectedChartDataAfter}</div>
                                    </div>
                                </div>
                            </div>
                            <div className='numerical-impact-data-bottom'>
                                <div className='impacted-block'>
                                    <div className='impacted-content'>
                                        <div>Impacted</div>
                                        <div>{selectedChartsData.impacted.toFixed(2)} ({(selectedChartsData.impacted_percent*100).toFixed(2)}%)</div>
                                    </div>
                                </div>
                                <div className='phased-out-block'>
                                    <div className='phased-out-content'>
                                        <div>Phased-out</div>
                                        <div>{selectedChartsData.phased_out.toFixed(2)} ({(selectedChartsData.phased_out_percent*100).toFixed(2)}%)</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <CircularProgressBar
                            value={selectedChartsData.delta}
                            radius={87}
                        />
                    </div>
                }
            </div>
        </>
    );
};