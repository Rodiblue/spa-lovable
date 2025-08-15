import React from 'react';
import styles from './chart.module.scss';
import { IOverviewFunctionElement } from '../../../../../../pages/overview/overview';
import { BarInfoPopup } from './components/barInfoPopup/barInfoPopup';

interface IChartProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
    onFamilyChange: (selected_family: string) => void;
}

export const Chart: React.FC<IChartProps> = (props) => {
    // STATE
    const [supportingData, setSupportingData] = React.useState<{maxValue: number | null;}>({maxValue: null});
    const [hoverFamily, setHoverFamily] = React.useState<string>('Total');

    const getBarsData = (): JSX.Element[] => {
        const barsData: JSX.Element[] = [];
        props.data.forEach((element: IOverviewFunctionElement, index: number) => {
            const barHeight: number = (Number(element.value_y) / supportingData.maxValue!) * 190;
            barsData.push(
                <div className={styles.barContainer}
                    key={element._uuid || element.id || `bar-${index}`}
                >
                    <div className={props.selectedFamily === element.family ? `${styles.bar} ${styles.selected}` : styles.bar}
                        style={{height: `${barHeight}px`}}
                        onClick={(e: any) => {props.onFamilyChange(element.family)}}
                        id={`fimilyBar_${element.family}`}
                    ></div>
                    <div className={styles.barName}>{element.family}</div>
                </div>
            )
        });
        return (barsData);
    };

    const getDigitalScaleData = (): JSX.Element[] => {
        const remainder: number = supportingData.maxValue! % 5;
        const integerPart: number = Math.floor(supportingData.maxValue! / 5);
        var step: number = 0;
        if (remainder === 0) {
            step = integerPart;
        }
        else {
            step = integerPart + 1;
        }
        var scaleNumber: number = 0;
        const digitalScaleData: JSX.Element[] = [];
        digitalScaleData.push(
            <div key={0} className={styles.scaleValue}>{scaleNumber}</div>
        )
        for (var i: number = 0; i < 5; ++i) {
            scaleNumber = scaleNumber + step;
            digitalScaleData.push(
                <div key={i + 1} className={styles.scaleValue}>{scaleNumber}</div>
            )
        };
        return (digitalScaleData);
    };

    const mouseMoveHandler = (e: any) => {
        const barInfoPopup = document.getElementById('bar-info-popup-282987');
        if (e.srcElement.id.startsWith('fimilyBar_')) {
            const newHoverFamily: string = e.srcElement.id.split('_')[1];
            setHoverFamily(newHoverFamily);
            const clientRect: any = e.target.getBoundingClientRect();
            const top: number = clientRect.y;
            const left: number = clientRect.x + 40;
            barInfoPopup!.style.top = `${top}px`;
            barInfoPopup!.style.left = `${left}px`;
            barInfoPopup!.style.visibility = 'visible';
        }
        else {
            barInfoPopup!.style.visibility = 'hidden';
            barInfoPopup!.style.top = `${0}px`;
            barInfoPopup!.style.left = `${0}px`;
        }
    };

    React.useEffect(() => {
        const newSupportingData: {maxValue: number | null;} = {maxValue: null};
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (newSupportingData.maxValue === null) {
                newSupportingData.maxValue = Number(element.value_y);
            }
            else {
                if (newSupportingData.maxValue < Number(element.value_y)) {
                    newSupportingData.maxValue = Number(element.value_y);
                }
            }
        });
        setSupportingData(newSupportingData);
    }, [props.data]);

    React.useEffect(() => {
        document.addEventListener("mousemove", mouseMoveHandler);
        return () => {
            document.removeEventListener("mousemove", mouseMoveHandler);
        };
    }, []);

    return (
        <div className={styles.chart}>
            <div className={styles.digitalScale}>
                {getDigitalScaleData()}
            </div>
            <div className={styles.gridContainer}>
                <div className={styles.grid}>
                    <div className={styles.sectionRow}></div>
                    <div className={styles.sectionRow}></div>
                    <div className={styles.sectionRow}></div>
                    <div className={styles.sectionRow}></div>
                    <div className={styles.sectionRow}></div>
                </div>
                <div className={styles.barsContainer}>
                    {getBarsData()}
                </div>
            </div>
            <BarInfoPopup
                data={props.data}
                hoverFamily={hoverFamily}
            />
        </div>
    );
};