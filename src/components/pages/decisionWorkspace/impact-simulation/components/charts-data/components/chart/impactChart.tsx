import React, { useMemo, useCallback, useRef, useEffect } from 'react';
import styles from './impactChart.module.scss';
import { BarInfoPopup } from './components/barInfoPopup/barInfoPopup';
import { IDiagram } from '../../../../../../../../models/impact-page/impactData';
import { _t } from '../../../../../../../../localization';

interface IChartProps {
    data: IDiagram[];
    onMouseMove?: (content: { label: string; value: string }, event: React.MouseEvent) => void;
    onMouseLeave?: () => void;
    onBarClick?: (diagramIndex: number) => void;
    selectedDiagramIndex?: number | null;
}

interface SupportingData {
    maxValue: number;
}

export const ImpactChart: React.FC<IChartProps> = (props) => {
    // Refs
    const chartRef = useRef<HTMLDivElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);

    // Props
    const selectedFamily: string = '';
    const onFamilyChange: (family: string) => void = () => {};
    const scaleSteps: number = 10;

    // State
    const [hoverFamily, setHoverFamily] = React.useState<string>('');
    const [isPopupVisible, setIsPopupVisible] = React.useState<boolean>(false);
    const [popupPosition, setPopupPosition] = React.useState<{ top: number; left: number }>({ top: 0, left: 0 });
    const lastHoverTargetRef = useRef<HTMLElement | null>(null);
    const lastCursorYRef = useRef<number | undefined>(undefined);
    
    const calculatePopupPosition = useCallback((target: HTMLElement, cursorY?: number) => {
        const rect = target.getBoundingClientRect();
        const containerMidpoint = rect.top + rect.height / 2;
        const y = cursorY ?? rect.top;
        
        // Determine if cursor is in top or bottom half
        const isBottomHalf = y >= containerMidpoint;
        
        let top = y;
        
        // If in bottom half, position bottom-left at cursor
        const popupElement = popupRef.current;
        if (isBottomHalf && popupElement) {
            const popupHeight = popupElement.offsetHeight;
            if (popupHeight > 0) {
                top = y - popupHeight;
            }
        }

        const anchorX = rect.left + rect.width / 2;
        let left = anchorX;

        if (popupElement) {
            const popupWidth = popupElement.offsetWidth;
            const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : undefined;
            const horizontalPadding = 16;

            if (viewportWidth && popupWidth > 0) {
                if (left + popupWidth > viewportWidth - horizontalPadding) {
                    left = Math.max(horizontalPadding, anchorX - popupWidth);
                }
            }
        }
        
        setPopupPosition({
            top,
            left
        });
    }, []);

    const updatePopupPosition = useCallback((target: HTMLElement | null, cursorY?: number) => {
        if (!target) return;
        
        // Store for recalculation after popup renders
        lastHoverTargetRef.current = target;
        lastCursorYRef.current = cursorY;

        calculatePopupPosition(target, cursorY);
    }, [calculatePopupPosition]);

    // Recalculate position after popup renders to get accurate height
    useEffect(() => {
        if (isPopupVisible && popupRef.current && lastHoverTargetRef.current) {
            calculatePopupPosition(lastHoverTargetRef.current, lastCursorYRef.current);
        }
    }, [calculatePopupPosition, isPopupVisible]);

    // Event handlers - defined before useMemo hooks that use them
    const handleBarHover = useCallback((event: React.MouseEvent, family: string) => {
        setHoverFamily(family);
        setIsPopupVisible(true);
        updatePopupPosition(event.currentTarget as HTMLElement, event.clientY);
    }, [updatePopupPosition]);

    const handleBarLeave = useCallback(() => {
        setHoverFamily('');
        setIsPopupVisible(false);
    }, []);

    const handleContainerMouseMove = useCallback((event: React.MouseEvent) => {
        updatePopupPosition(event.currentTarget as HTMLElement, event.clientY);
    }, [updatePopupPosition]);

    const handleContainerMouseLeave = useCallback(() => {
        handleBarLeave();
        props.onMouseLeave?.();
    }, [handleBarLeave, props.onMouseLeave]);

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

            const isHovered = hoverFamily === label;
            const isSelectedBar = props.selectedDiagramIndex === index;

            return (
                <div
                    className={`${styles['bar-container']} ${(isHovered || isSelectedBar) ? styles['bar-container--hovered'] : ''}`}
                    key={label || `bar-${index}`}
                    data-family={label}
                    data-value={label}
                    onMouseEnter={(event) => handleBarHover(event, label)}
                    onMouseMove={handleContainerMouseMove}
                    onMouseLeave={handleContainerMouseLeave}
                    onClick={() => props.onBarClick?.(index)}
                >
                    <div className={styles['bar-group']}>
                        <div
                            className={`${styles['bar']} ${styles['bar--before']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${beforeHeight}%` }}
                            onClick={() => onFamilyChange(label)}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--after']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${afterHeight}%` }}
                            onClick={() => onFamilyChange(label)}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--impacted']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${impactedHeight}%` }}
                            onClick={() => onFamilyChange(label)}
                        />
                        <div
                            className={`${styles['bar']} ${styles['bar--phased-out']} ${isSelected ? styles['selected'] : ''}`}
                            style={{ height: `${phasedOutHeight}%` }}
                            onClick={() => onFamilyChange(label)}
                        />
                    </div>
                    <div className={styles['bar-name']} title={label}>
                        {label}
                    </div>
                </div>
            );
        });
    }, [props.data, props.selectedDiagramIndex, selectedFamily, hoverFamily, supportingData.maxValue, onFamilyChange, handleBarHover, handleContainerMouseMove, handleContainerMouseLeave]);

    // Early return for empty data
    if (!props.data || props.data.length === 0) {
        return (
            <div className={styles['chart']} ref={chartRef}>
                <div className={styles['empty-state']}>
                    <p>{_t('no_data_available')}</p>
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
                    ref={popupRef}
                    data={props.data}
                    hoverFamily={hoverFamily}
                    position={popupPosition}
                />
            )}
        </div>
    );
};