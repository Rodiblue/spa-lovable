import React, { useMemo, useCallback, useRef } from 'react';
import styles from './impactChart.module.scss';
import { BarInfoPopup } from './components/barInfoPopup/barInfoPopup';
import { IDiagram } from '../../../../../../../../models/impact-page/impactData';

interface IChartProps {
    data: IDiagram[];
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

    // State
    const [hoverFamily, setHoverFamily] = React.useState<string>('');
    const [isPopupVisible, setIsPopupVisible] = React.useState<boolean>(false);
    const [popupPosition, setPopupPosition] = React.useState<{ top: number; left: number }>({ top: 0, left: 0 });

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

        const scaleSteps = 5;
        const step = Math.ceil(supportingData.maxValue / scaleSteps);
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

        return props.data.map((element, index) => {
            const beforeHeight = supportingData.maxValue
                ? (Number(element.before) / supportingData.maxValue) * 190
                : 0;
            const afterHeight = supportingData.maxValue
                ? (Number(element.after) / supportingData.maxValue) * 190
                : 0;
            const impactedHeight = supportingData.maxValue
                ? (Number(element.impacted) / supportingData.maxValue) * 190
                : 0;
            const phasedOutHeight = supportingData.maxValue
                ? (Number(element.phased_out) / supportingData.maxValue) * 190
                : 0;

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
                            style={{ height: `${beforeHeight}px` }}
                            onClick={() => onFamilyChange(label)}
                            onMouseEnter={(e) => handleBarHover(e, label)}
                            onMouseLeave={handleBarLeave}
                            title={`Before: ${Number(element.before).toLocaleString()}`}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--after']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${afterHeight}px` }}
                            onClick={() => onFamilyChange(label)}
                            onMouseEnter={(e) => handleBarHover(e, label)}
                            onMouseLeave={handleBarLeave}
                            title={`After: ${Number(element.after).toLocaleString()}`}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--impacted']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${impactedHeight}px` }}
                            onClick={() => onFamilyChange(label)}
                            onMouseEnter={(e) => handleBarHover(e, label)}
                            onMouseLeave={handleBarLeave}
                            title={`Impacted: ${Number(element.impacted).toLocaleString()}`}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--phased-out']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${phasedOutHeight}px` }}
                            onClick={() => onFamilyChange(label)}
                            onMouseEnter={(e) => handleBarHover(e, label)}
                            onMouseLeave={handleBarLeave}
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
                        {value.toLocaleString()}
                    </div>
                ))}
            </div>
            
            <div className={styles['grid-container']}>
                <div className={styles['grid']}>
                    {Array.from({ length: 5 }, (_, index) => (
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