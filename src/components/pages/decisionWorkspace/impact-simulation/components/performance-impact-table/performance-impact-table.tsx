import React, { useMemo } from 'react';
import styles from './performance-impact-table.module.scss';
import { IChart, IDiagram } from '../../../../../../models/impact-page/impactData';
import { ImpactSelectBox } from './impactSelectBox';
import { IconButton } from '../../../../../templates/iconButton/iconButton';
import XIcon from '../../../../../../assets/icons/x-icon.svg?react';
import { _t } from '../../../../../../localization';

interface IPerformanceImpactTableProps {
    performanceData: IChart;
    id: number;
    onRemove: (id: number) => void;
}

export const PerformanceImpactTable: React.FC<IPerformanceImpactTableProps> = (props) => {
    const [selectedEntity, setSelectedEntity] = React.useState<string | null>(null);
    const [selectedMeasure, setSelectedMeasure] = React.useState<string | null>(null);
    const [selectedChartsData, setSelectedChartsData] = React.useState<IDiagram | undefined>(undefined);

    // Parse diagrams to extract entities and measures
    const entityMeasureMap = useMemo(() => {
        const map = new Map<string, Set<string>>(); // entity -> measures
        props.performanceData.diagrams.forEach((diagram) => {
            const parts = diagram.diagram_name.split('.');
            if (parts.length === 2) {
                const [entity, measure] = parts;
                if (!map.has(entity)) {
                    map.set(entity, new Set());
                }
                map.get(entity)!.add(measure);
            }
        });
        return map;
    }, [props.performanceData.diagrams]);

    // Get unique entities
    const entities = useMemo(() => {
        return Array.from(entityMeasureMap.keys()).sort();
    }, [entityMeasureMap]);

    // Get measures for selected entity
    const measures = useMemo(() => {
        if (!selectedEntity) return [];
        return Array.from(entityMeasureMap.get(selectedEntity) || []).sort();
    }, [selectedEntity, entityMeasureMap]);

    // Reset measure when entity changes
    React.useEffect(() => {
        setSelectedMeasure(null);
    }, [selectedEntity]);

    // Find diagram when both entity and measure are selected
    React.useEffect(() => {
        if (selectedEntity && selectedMeasure) {
            const diagramName = `${selectedEntity}.${selectedMeasure}`;
            const diagram = props.performanceData.diagrams.find(
                (d: IDiagram) => d.diagram_name === diagramName
            );
            setSelectedChartsData(diagram);
        } else {
            setSelectedChartsData(undefined);
        }
    }, [selectedEntity, selectedMeasure, props.performanceData.diagrams]);

    const formatNumber = (num: number): string => {
        return num.toLocaleString();
    };

    const DonutChart: React.FC<{ value: number; total: number }> = ({ value }) => {
        const absValue = Math.abs(value);
        const svgSize = 172;
        const center = svgSize / 2; // 86
        
        // Define the three circles with specific radii, stroke widths, and gaps
        // Outer layer touches SVG limits (86px from center), stroke width 8.5px
        // Gap between outer and middle: 4.5px, middle stroke width: 7.5px
        // Gap between middle and inner: 2.5px, inner stroke width: 6px
        const circles = [
            { 
                radius: 57, 
                strokeWidth: 10, 
                range: [0, 100], 
                color: "var(--Primary-400)"
            }, // Inner layer: 0-100%
            { 
                radius: 69, 
                strokeWidth: 10, 
                range: [100, 200], 
                color: "var(--Primary-500)"
            }, // Middle layer: 100-200%
            { 
                radius: 81, 
                strokeWidth: 10, 
                range: [200, Infinity], 
                color: "var(--Primary-600)"
            } // Outer layer: 200%+
        ];

        const renderCircle = (circle: typeof circles[0], index: number) => {
            const circumference = 2 * Math.PI * circle.radius;
            const strokeDasharray = circumference;
            
            // Calculate how much of this circle should be filled
            let progress = 0;
            if (absValue > circle.range[0]) {
                const rangeSize = circle.range[1] === Infinity ? 100 : circle.range[1] - circle.range[0];
                const valueInRange = Math.min(absValue - circle.range[0], rangeSize);
                progress = Math.min(valueInRange / rangeSize, 1);
            }
            
            const strokeDashoffset = circumference - (progress * circumference);
            
            return (
                <g key={index}>
                    {/* Background circle */}
                    <circle
                        cx={center}
                        cy={center}
                        r={circle.radius}
                        fill="none"
                        stroke="var(--Gray-200)"
                        strokeWidth={circle.strokeWidth}
                    />
                    {/* Progress circle */}
                    <circle
                        cx={center}
                        cy={center}
                        r={circle.radius}
                        fill="none"
                        stroke={circle.color}
                        strokeWidth={circle.strokeWidth}
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className={styles['donut-progress']}
                    />
                </g>
            );
        };

        return (
            <div className={styles['donut-chart']}>
                <svg width={svgSize} height={svgSize} className={styles['donut-svg']}>
                    {circles.map((circle, index) => renderCircle(circle, index))}
                </svg>
                <div className={styles['donut-center']}>
                    <div className={styles['donut-total-label']}>{_t('total')}</div>
                    <div className={styles['donut-total-value']}>{value.toFixed(2)}%</div>
                </div>
            </div>
        );
    };

    return (
        <div className={styles['performance-dashboard']}>
            {/* Close button positioned absolutely in top right corner */}
            <IconButton
                icon={<XIcon/>}
                onClick={() => props.onRemove(props.id)}
                buttonStyle='tertiary'
                buttonSize='XS'
                className={styles['close-button']}
            />
            
            {/* Header with dropdown and percentage */}
            <div className={styles['dashboard-header']}>
                <div className={styles['dropdowns-container']}>
                    <ImpactSelectBox
                        elements={entities}
                        getValue={(entity: string) => entity}
                        getLabel={(entity: string) => entity}
                        onChange={(entity: string) => setSelectedEntity(entity)}
                        selectedValue={selectedEntity}
                        label={_t('select_entity')}
                    />
                    <ImpactSelectBox
                        elements={measures}
                        getValue={(measure: string) => measure}
                        getLabel={(measure: string) => measure}
                        onChange={(measure: string) => setSelectedMeasure(measure)}
                        selectedValue={selectedMeasure}
                        label={_t('change_measure')}
                        disabled={!selectedEntity}
                    />
                </div>
                <div className={styles['percentage-container']}>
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
                                <span className={`${styles['stat-label']} ${styles['before']}`}>{_t('before')}</span>
                                <h6 className={styles['stat-value']}>{formatNumber(selectedChartsData.before)}</h6>
                            </div>
                            <div className={`${styles['stat-box']} ${styles['after']}`}>
                                <span className={`${styles['stat-label']} ${styles['after']}`}>{_t('after')}</span>
                                <h6 className={`${styles['stat-value']} ${styles['after']}`}>{formatNumber(selectedChartsData.after)}</h6>
                            </div>
                        </div>

                        {/* Impacted/Phased out */}
                        <div className={styles['impact-container']}>
                            <div className={`${styles['stat-box']} ${styles['impacted']}`}>
                                <span className={`${styles['stat-label']} ${styles['impacted']}`}>{_t('impacted')}</span>
                                <div className={styles['stat-value']}>
                                    <h4 className={`${styles['stat-value-number']} ${styles['impacted']}`}>{formatNumber(selectedChartsData.impacted)}</h4>
                                    <span className={`${styles['stat-percentage']} ${styles['impacted']}`}>
                                        ({(selectedChartsData.impacted_percent * 100).toFixed(2)}%)
                                    </span> 
                                </div>
                            </div>
                            <div className={`${styles['stat-box']} ${styles['phased-out']}`}>
                                <span className={`${styles['stat-label']} ${styles['phased-out']}`}>{_t('phased_out_lowercase')}</span>
                                <div className={styles['stat-value']}>
                                    <h4 className={`${styles['stat-value-number']} ${styles['phased-out']}`}>{formatNumber(selectedChartsData.phased_out)}</h4>
                                    <span className={`${styles['stat-percentage']} ${styles['phased-out']}`}>
                                        ({(selectedChartsData.phased_out_percent * 100).toFixed(2)}%)
                                    </span>
                                </div>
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