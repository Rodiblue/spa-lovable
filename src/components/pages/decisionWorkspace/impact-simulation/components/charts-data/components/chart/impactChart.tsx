import React, { useMemo, useCallback, useRef } from 'react';
import styles from './impactChart.module.scss';
import { BarInfoPopup } from './components/barInfoPopup/barInfoPopup';
import { IDiagram } from '../../../../../../../../models/impact-page/impactData';

interface IChartProps {
    data: IDiagram[];
    onMouseMove?: (content: { label: string; value: string }, event: React.MouseEvent) => void;
    onMouseLeave?: () => void;
}

interface SupportingData {
    maxValue: number;
}

export const ImpactChart: React.FC<IChartProps> = (props) => {
    // Refs
    const chartRef = useRef<HTMLDivElement>(null);

    // Props
    const selectedFamily: string = '';
    const onFamilyChange: (family: string) => void = () => {};
    const scaleSteps: number = 10;

    // State
    const [hoverFamily, setHoverFamily] = React.useState<string>('');
    const [isPopupVisible, setIsPopupVisible] = React.useState<boolean>(false);
    const [popupPosition, setPopupPosition] = React.useState<{ top: number; left: number }>({ top: 0, left: 0 });

    // Helper function for tooltip values
    const getTooltipValue = (value: number, comparedTo: number): string => {
        return `${value} (${(value/comparedTo*100).toFixed(2)}%)`;
    };

    // Event handlers - defined before useMemo hooks that use them
    const handleBarHover = useCallback((event: React.MouseEvent, family: string) => {
        setHoverFamily(family);
        setIsPopupVisible(true);
        
        const rect = event.currentTarget.getBoundingClientRect();
        
        setPopupPosition({
            top: rect.top,
            left: rect.left + 40
        });
    }, []);

    const handleBarLeave = useCallback(() => {
        setHoverFamily('');
        setIsPopupVisible(false);
    }, []);

    // Memoized calculations
    const supportingData = useMemo((): SupportingData => {
        if (!props.data || props.data.length === 0) {
            return { maxValue: 0 };
        }

        const values: number[] = [];
        for (const element of props.data) {
            values.push(
                Number(element.before) || 0,
                Number(element.after) || 0,
                Number(element.impacted) || 0,
                Number(element.phased_out) || 0
            );
        }

        return {
            maxValue: Math.max(...values)
        };
    }, [props.data]);

    // Memoized scale data
    const scaleData = useMemo(() => {
        if (supportingData.maxValue === 0) return [];

        const step = Math.ceil(100 / scaleSteps);
        const scaleValues: number[] = [];

        for (let i = 0; i <= scaleSteps; i++) {
            scaleValues.push(i * step);
        }

        return scaleValues;
    }, [supportingData.maxValue]);

    // Memoized bars data
    const barsData = useMemo(() => {
        if (!props.data || props.data.length === 0 || supportingData.maxValue === 0) {
            return [];
        }

        const maxBarHeight = 100;

        return props.data.map((element, index) => {
            const beforeHeight = maxBarHeight;
            const afterHeight = (element.after / element.before * maxBarHeight);
            const impactedHeight = (element.impacted / element.before * maxBarHeight);
            const phasedOutHeight = (element.phased_out / element.before * maxBarHeight);

            const isSelected = selectedFamily !== '';
            const label = element.diagram_name || '';

            return (
                <div
                    className={styles['bar-container']}
                    key={label || `bar-${index}`}
                    data-family={label}
                    data-value={label}
                >
                    <div className={styles['bar-group']}>
                        <div
                            className={`${styles['bar']} ${styles['bar--before']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${beforeHeight}%` }}
                            onClick={() => onFamilyChange(label)}
                            onMouseMove={props.onMouseMove ? (e) => props.onMouseMove!({ label: 'Before', value: getTooltipValue(element.before, element.before) }, e) : undefined}
                            onMouseLeave={props.onMouseLeave || handleBarLeave}
                            onMouseEnter={!props.onMouseMove ? (e) => handleBarHover(e, label) : undefined}
                            title={`Before: ${Number(element.before).toLocaleString()}`}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--after']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${afterHeight}%` }}
                            onClick={() => onFamilyChange(label)}
                            onMouseMove={props.onMouseMove ? (e) => props.onMouseMove!({ label: 'After', value: getTooltipValue(element.after, element.before) }, e) : undefined}
                            onMouseLeave={props.onMouseLeave || handleBarLeave}
                            onMouseEnter={!props.onMouseMove ? (e) => handleBarHover(e, label) : undefined}
                            title={`After: ${Number(element.after).toLocaleString()}`}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--impacted']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${impactedHeight}%` }}
                            onClick={() => onFamilyChange(label)}
                            onMouseMove={props.onMouseMove ? (e) => props.onMouseMove!({ label: 'Impacted', value: getTooltipValue(element.impacted, element.before) }, e) : undefined}
                            onMouseLeave={props.onMouseLeave || handleBarLeave}
                            onMouseEnter={!props.onMouseMove ? (e) => handleBarHover(e, label) : undefined}
                            title={`Impacted: ${Number(element.impacted).toLocaleString()}`}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--phased-out']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${phasedOutHeight}%` }}
                            onClick={() => onFamilyChange(label)}
                            onMouseMove={props.onMouseMove ? (e) => props.onMouseMove!({ label: 'Phased out', value: getTooltipValue(element.phased_out, element.before) }, e) : undefined}
                            onMouseLeave={props.onMouseLeave || handleBarLeave}
                            onMouseEnter={!props.onMouseMove ? (e) => handleBarHover(e, label) : undefined}
                            title={`Phased out: ${Number(element.phased_out).toLocaleString()}`}
                        />
                    </div>
                    <div className={styles['bar-name']} title={label}>
                        {label}
                    </div>
                </div>
            );
        });
    }, [props.data, selectedFamily, hoverFamily, supportingData.maxValue, onFamilyChange, handleBarHover, handleBarLeave]);

    // Early return for empty data
    if (!props.data || props.data.length === 0) {
        return (
            <div className={styles['chart']} ref={chartRef}>
                <div className={styles['empty-state']}>
                    <p>No data available</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles['chart']} ref={chartRef}>
            <div className={styles['digital-scale']}>
                {scaleData.map((value, index) => (
                    <div key={index} className={styles['scale-value']}>
                        {value.toFixed(0)}%
                    </div>
                ))}
            </div>
            
            <div className={styles['grid-container']}>
                <div className={styles['grid']}>
                    {Array.from({ length: scaleSteps }, (_, index) => (
                        <div key={index} className={styles['section-row']} />
                    ))}
                </div>
                
                <div className={styles['bars-container']}>
                    {barsData}
                </div>
            </div>
            
            {isPopupVisible && hoverFamily && (
                <BarInfoPopup
                    data={props.data}
                    hoverFamily={hoverFamily}
                    position={popupPosition}
                />
            )}
        </div>
    );
};