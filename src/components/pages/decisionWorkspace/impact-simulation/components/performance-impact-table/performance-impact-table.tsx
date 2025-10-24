import React from 'react';
import styles from './performance-impact-table.module.scss';
import { IChart, IDiagram } from '../../../../../../models/impact-page/impactData';
import { ImpactSelectBox } from './impactSelectBox';
import { IconButton } from '../../../../../templates/iconButton/iconButton';
import XIcon from '../../../../../../assets/icons/x-icon.svg?react';

interface IPerformanceImpactTableProps {
    performanceData: IChart;
    id: number;
    onRemove: (id: number) => void;
}

export const PerformanceImpactTable: React.FC<IPerformanceImpactTableProps> = (props) => {
    const [selectedChartsData, setSelectedChartsData] = React.useState<IDiagram | undefined>(undefined);

    const selectChartsData = (diagram: IDiagram) => {
        setSelectedChartsData(diagram);
    };

    React.useEffect(() => {
        if (selectedChartsData !== undefined) {
            const diagram: IDiagram = props.performanceData.diagrams.find((diagramOne: IDiagram) => diagramOne.diagram_name === selectedChartsData.diagram_name)!;
            setSelectedChartsData(diagram);
        }
    }, [props.performanceData])

    const formatNumber = (num: number): string => {
        return num.toLocaleString();
    };

    const DonutChart: React.FC<{ value: number; total: number }> = ({ value, total }) => {
        const percentage = Math.abs((value / total) * 100);
        const circumference = 2 * Math.PI * 45; // radius = 45
        const strokeDasharray = circumference;
        // For anti-clockwise from right: start with full offset and reduce it
        const strokeDashoffset = circumference - (percentage / 100) * circumference;
        
        // Use green for positive values, blue for negative values
        const strokeColor = value >= 0 ? "#10B981" : "#1E40AF";

        return (
            <div className={styles['donut-chart']}>
                <svg width="120" height="120" className={styles['donut-svg']}>
                    <circle
                        cx="60"
                        cy="60"
                        r="45"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="8"
                    />
                    <circle
                        cx="60"
                        cy="60"
                        r="45"
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="8"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className={styles['donut-progress']}
                    />
                </svg>
                <div className={styles['donut-center']}>
                    <div className={styles['donut-total-label']}>Total:</div>
                    <div className={styles['donut-total-value']}>{value.toFixed(2)}%</div>
                </div>
            </div>
        );
    };

    return (
        <div className={styles['performance-dashboard']}>
            {/* Header with dropdown and percentage */}
            <div className={styles['dashboard-header']}>
                <div className={styles['dropdowns-container']}>
                    <div className={styles['dropdown-group']}>
                        <label className={`${styles['dropdown-label']} h8`}>Change measure</label>
                        <ImpactSelectBox
                            elements={props.performanceData.diagrams}
                            getValue={(diagram: IDiagram) => diagram.diagram_name}
                            getLabel={(diagram: IDiagram) => diagram.diagram_name}
                            onChange={(diagram: IDiagram) => selectChartsData(diagram)}
                        />
                    </div>
                </div>
                <div className={styles['button-percentage-container']}>
                    <IconButton
                        icon={<XIcon/>}
                        onClick={() => props.onRemove(props.id)}
                        buttonStyle='tertiary'
                        buttonSize='XS'
                    />
                    <div className={styles['percentage-display']}>
                        {selectedChartsData ? (selectedChartsData.delta_percent * 100).toFixed(2) : '0.00'}%
                    </div>
                </div>
            </div>

            {/* Main content area */}
            {selectedChartsData && (
                <div className={styles['dashboard-content']}>
                    {/* Left side - Stats */}
                    <div className={styles['stats-section']}>
                        {/* Before/After comparison */}
                        <div className={styles['before-after-container']}>
                            <div className={`${styles['stat-box']} ${styles['before']}`}>
                                <span className={`${styles['stat-label']} ${styles['before']}`}>Before</span>
                                <h3 className={styles['stat-value']}>{formatNumber(selectedChartsData.before)}</h3>
                            </div>
                            <div className={`${styles['stat-box']} ${styles['after']}`}>
                                <span className={`${styles['stat-label']} ${styles['after']}`}>After</span>
                                <h3 className={styles['stat-value']}>{formatNumber(selectedChartsData.after)}</h3>
                            </div>
                        </div>

                        {/* Impacted/Phased out */}
                        <div className={styles['impact-container']}>
                            <div className={`${styles['stat-box']} ${styles['impacted']}`}>
                                <span className={`${styles['stat-label']} ${styles['impacted']}`}>Impacted</span>
                                <h3 className={styles['stat-value']}>
                                    {formatNumber(selectedChartsData.impacted)} 
                                    <span className={styles['stat-percentage']}>
                                        ({(selectedChartsData.impacted_percent * 100).toFixed(2)}%)
                                    </span>
                                </h3>
                            </div>
                            <div className={`${styles['stat-box']} ${styles['phased-out']}`}>
                                <span className={`${styles['stat-label']} ${styles['phased-out']}`}>Phased out</span>
                                <h3 className={styles['stat-value']}>
                                    {formatNumber(selectedChartsData.phased_out)}
                                    <span className={styles['stat-percentage']}>
                                        ({(selectedChartsData.phased_out_percent * 100).toFixed(2)}%)
                                    </span>
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Donut Chart */}
                    <div className={styles['chart-section']}>
                        <DonutChart 
                            value={selectedChartsData.delta * 100} 
                            total={100} 
                        />
                    </div>
                </div>
            )}
        </div>
    );
};