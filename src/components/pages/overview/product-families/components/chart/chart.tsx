import React, { useMemo, useCallback, useRef } from 'react';
import styles from './chart.module.scss';
import { IOverviewFunctionElement } from '../../../../../../pages/overview/overview';
import { BarInfoPopup } from './components/barInfoPopup/barInfoPopup';

interface IChartProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
    onFamilyChange: (selected_family: string) => void;
}

interface SupportingData {
    maxValue: number;
}

export const Chart: React.FC<IChartProps> = (props) => {
    // Refs
    const chartRef = useRef<HTMLDivElement>(null);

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

        const values = props.data.map(element => Number(element.value_y));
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
            const barHeight = (Number(element.value_y) / supportingData.maxValue) * 190;
            const isSelected = props.selectedFamily === element.family;
            
            return (
                <div 
                    className={styles.barContainer}
                    key={element._uuid || element.id || `bar-${index}`}
                    data-family={element.family}
                    data-value={element.value_y}
                >
                    <div 
                        className={`${styles.bar} ${isSelected ? styles.selected : ''}`}
                        style={{ height: `${barHeight}px` }}
                        onClick={() => props.onFamilyChange(element.family)}
                        onMouseEnter={(e) => handleBarHover(e, element.family)}
                        onMouseLeave={handleBarLeave}
                    />
                    <div className={styles.barName} title={element.family}>
                        {element.family}
                    </div>
                </div>
            );
        });
    }, [props.data, props.selectedFamily, hoverFamily, supportingData.maxValue, props.onFamilyChange, handleBarHover, handleBarLeave]);

    // Early return for empty data
    if (!props.data || props.data.length === 0) {
        return (
            <div className={styles.chart} ref={chartRef}>
                <div className={styles.emptyState}>
                    <p>No data available</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.chart} ref={chartRef}>
            <div className={styles.digitalScale}>
                {scaleData.map((value, index) => (
                    <div key={index} className={styles.scaleValue}>
                        {value.toLocaleString()}
                    </div>
                ))}
            </div>
            
            <div className={styles.gridContainer}>
                <div className={styles.grid}>
                    {Array.from({ length: 5 }, (_, index) => (
                        <div key={index} className={styles.sectionRow} />
                    ))}
                </div>
                
                <div className={styles.barsContainer}>
                    {barsData}
                </div>
            </div>
            
            {isPopupVisible && hoverFamily && (
                <BarInfoPopup
                    data={props.data}
                    hoverFamily={hoverFamily}
                    position={popupPosition}
                    onClose={() => {
                        setIsPopupVisible(false);
                        setHoverFamily('');
                    }}
                />
            )}
        </div>
    );
};