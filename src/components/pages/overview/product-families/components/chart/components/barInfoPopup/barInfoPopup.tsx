import React, { useMemo } from 'react';
import styles from './barInfoPopup.module.scss';
import { IOverviewFunctionElement } from '../../../../../../../../pages/overview/overview';
import ArrowIcon from '../../../../../../../../assets/overview/arrow-polygon-icon.svg?react';

interface IBarInfoPopupProps {
    data: IOverviewFunctionElement[];
    hoverFamily: string;
    position?: { top: number; left: number };
}

export const BarInfoPopup: React.FC<IBarInfoPopupProps> = (props) => {
    // Memoized family data lookup for better performance
    const familyData = useMemo(() => {
        if (!props.hoverFamily || !props.data) return undefined;
        return props.data.find((element: IOverviewFunctionElement) => element.family === props.hoverFamily);
    }, [props.data, props.hoverFamily]);

    // Memoized popup style calculation
    const popupStyle = useMemo(() => {
        if (!props.position) {
            return {
                visibility: 'hidden' as const,
                top: '0px',
                left: '0px'
            };
        }

        return {
            position: 'fixed' as const,
            top: `${props.position.top}px`,
            left: `${props.position.left}px`,
            visibility: 'visible' as const,
            zIndex: 1000
        };
    }, [props.position]);

    // Early return if no family data
    if (!familyData) {
        return null;
    }

    return (
        <div 
            className={styles['bar-info-popup']}
            id={'bar-info-popup-282987'}
            style={popupStyle}
            role="tooltip"
            aria-label={`${familyData.family} revenue information`}
        >
            <div className={styles['content-container']}>
                <div className={styles['content']}>
                    <div className={styles['info-container']}>
                        <div className={styles['icon-container']}>
                            {/* Icon placeholder for future use */}
                        </div>
                        <div className={styles['family-info']}>
                            <div className={styles['name']}>
                                Family: 
                                <div className={styles['data']} title={familyData.family}>
                                    {familyData.family}
                                </div>
                            </div>
                            <div className={styles['name']}>
                                Revenue: 
                                <div className={styles['data']}>
                                    {familyData.value_y.toFixed(0)}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={styles['arrow']}>
                        <ArrowIcon />
                    </div>
                </div>
            </div>
        </div>
    );
};