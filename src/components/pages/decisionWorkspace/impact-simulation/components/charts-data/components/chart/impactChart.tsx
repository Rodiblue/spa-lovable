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

        const values = props.data.map(element => Number(element.before));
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
            const barHeight = (Number(element.before) / supportingData.maxValue) * 190;
            const isSelected = selectedFamily !== '';
            
            return (
                <div 
                    className={styles['bar-container']}
                    key={element.diagram_name || `bar-${index}`}
                    data-family={''}
                    data-value={element.before}
                >
                    <div 
                        className={`${styles['bar']} ${isSelected ? styles['selected'] : ''}`}
                        style={{ height: `${barHeight}px` }}
                        onClick={() => onFamilyChange('')}
                        onMouseEnter={(e) => handleBarHover(e, '')}
                        onMouseLeave={handleBarLeave}
                    />
                    <div className={styles['bar-name']} title={''}>
                        {''}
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