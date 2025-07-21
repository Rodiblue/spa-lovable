import React from 'react';
import styles from './barInfoPopup.module.scss';
import { IOverviewFunctionElement } from '../../../../../../../../pages/overview/overview';
import ArrowIcon from '../../../../../../../../assets/overview/arrow-polygon-icon.svg?react';

interface IBarInfoPopupProps {
    data: IOverviewFunctionElement[];
    hoverFamily: string;
}

export const BarInfoPopup: React.FC<IBarInfoPopupProps> = (props) => {
    // STATE
    const [familyData, setFamilyData] = React.useState<IOverviewFunctionElement | undefined>(undefined);

    React.useEffect(() => {
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (element.family === props.hoverFamily) {
                setFamilyData(element);
            }
        });
    }, [props.data, props.hoverFamily]);

    return (
        <div className={styles['bar-info-popup']}
            id={'bar-info-popup-282987'}
            // style={countryData.code === '' ? {visibility: 'hidden'} : {}}
        >
            <div className={styles['content-container']}>
                <div className={styles['content']}>
                    <div className={styles['info-container']}>
                        <div className={styles['icon-container']}>
                        </div>
                        <div className={styles['family-info']}>
                            <div className={styles['name']}>Family: <div className={styles['data']}>{familyData === undefined ? '' : familyData.family}</div></div>
                            <div className={styles['name']}>Revenue: <div className={styles['data']}>{familyData === undefined ? '' : familyData.value_y.toFixed(0)}</div></div>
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