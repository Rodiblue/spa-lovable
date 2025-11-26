import { useMemo, forwardRef } from 'react';
import styles from './barInfoPopup.module.scss';
import { _t } from '../../../../../../../../../../localization';

interface IBarInfoPopupProps {
    data: any[];
    hoverFamily: string;
    position?: { top: number; left: number };
}

interface MetricDescriptor {
    key: string;
    label: string;
    absolute: number;
    percent: number;
}

export const BarInfoPopup = forwardRef<HTMLDivElement, IBarInfoPopupProps>((props, ref) => {
    const familyData = useMemo(() => {
        if (!props.hoverFamily || !props.data) return undefined;
        return props.data.find((element: any) => {
            return element.diagram_name === props.hoverFamily || element.family === props.hoverFamily;
        });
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

    const baseValue = Number(familyData.before) || 0;

    const metrics: MetricDescriptor[] = [
        {
            key: 'before',
            label: _t('before'),
            absolute: Number(familyData.before) || 0,
            percent: baseValue === 0 ? 0 : 100
        },
        {
            key: 'after',
            label: _t('after'),
            absolute: Number(familyData.after) || 0,
            percent: baseValue === 0 ? 0 : (Number(familyData.after) / baseValue) * 100
        },
        {
            key: 'impacted',
            label: _t('impacted'),
            absolute: Number(familyData.impacted) || 0,
            percent: baseValue === 0 ? 0 : (Number(familyData.impacted) / baseValue) * 100
        },
        {
            key: 'phasedOut',
            label: _t('phased_out'),
            absolute: Number(familyData.phased_out) || 0,
            percent: baseValue === 0 ? 0 : (Number(familyData.phased_out) / baseValue) * 100
        }
    ];

    return (
        <div 
            ref={ref}
            className={styles['bar-info-popup']}
            id={'bar-info-popup-282987'}
            style={popupStyle}
            role="tooltip"
            aria-label={`${familyData.diagram_name || familyData.family} summary`}
        >
            <div className={styles['content-container']}>
                <div className={styles['content']}>
                    <div className={styles['info-container']}>
                        <div className={styles['family-info']}>
                            <div className={styles['title-row']}>
                                <span className={`${styles['family-name']} h7 font-bold`} title={familyData.diagram_name || familyData.family}>
                                    {familyData.diagram_name || familyData.family}
                                </span>
                            </div>
                            <div className={styles['metrics']}>
                                {metrics.map((metric) => (
                                    <div key={metric.key} className={styles['metric']}>
                                        <div className={styles['metric-left']}>
                                            <div 
                                                className={styles['metric-icon']}
                                                data-metric-key={metric.key}
                                            />
                                            <span className={`${styles['metric-label']} h8`}>{metric.label}</span>
                                        </div>
                                        <span className={`${styles['metric-percent']} h7 font-bold`}>
                                            {Math.round(metric.percent)}%
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});