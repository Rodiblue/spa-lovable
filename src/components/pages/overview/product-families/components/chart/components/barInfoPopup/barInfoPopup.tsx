import React from 'react';
import styles from './barInfoPopup.module.scss';
import { IOverviewFunctionElement } from '../../../../../../../../pages/overview/overview';
import ArrowIcon from '../../../../../../../../assets/overview/arrow-polygon-icon.svg?react';

interface IBarInfoPopupProps {
    data: IOverviewFunctionElement[];
    hoverFamily: string;
    position?: { top: number; left: number };
    onClose?: () => void;
}

export const BarInfoPopup: React.FC<IBarInfoPopupProps> = (props) => {
    // STATE
    const [familyData, setFamilyData] = React.useState<IOverviewFunctionElement | undefined>(undefined);

    React.useEffect(() => {
        const foundData = props.data.find((element: IOverviewFunctionElement) => element.family === props.hoverFamily);
        setFamilyData(foundData);
    }, [props.data, props.hoverFamily]);

    // Legacy support - if position is not provided, use the old positioning logic
    const popupStyle = props.position ? {
        position: 'fixed' as const,
        top: `${props.position.top}px`,
        left: `${props.position.left}px`,
        visibility: 'visible' as const
    } : {
        visibility: 'hidden' as const,
        top: '0px',
        left: '0px'
    };

    return (
        <div 
            className={styles['bar-info-popup']}
            id={'bar-info-popup-282987'}
            style={popupStyle}
        >
            <div className={styles['content-container']}>
                <div className={styles['content']}>
                    <div className={styles['info-container']}>
                        <div className={styles['icon-container']}>
                        </div>
                        <div className={styles['family-info']}>
                            <div className={styles['name']}>Family: <div className={styles['data']}>{familyData?.family || ''}</div></div>
                            <div className={styles['name']}>Revenue: <div className={styles['data']}>{familyData?.value_y.toFixed(0) || ''}</div></div>
                        </div>
                    </div>
                    <div className={styles['arrow']}>
                        <ArrowIcon/>
                    </div>
                </div>
            </div>
        </div>
    );
};