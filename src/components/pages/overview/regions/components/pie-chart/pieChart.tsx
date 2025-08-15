import React from 'react';
import styles from './pieChart.module.scss';
// import { ReactComponent as ExtendIcon } from './../../../../../assets/icons-categories/steering-cockpit/overview/scale-extend-24-icon.svg';
import { PieChart } from 'devextreme-react';
import { Connector, Label, Legend, Series } from 'devextreme-react/chart';

interface IPieChartProps {
    data: {name: string; value: number; color: string;}[];
    chartName: string;
}

export const RegionPieChart: React.FC<IPieChartProps> = (props) => {
    // STATE
    const [palette, setPalette] = React.useState<string[]>(['#0ED9A9', '#E4DAF8', '#78CBB2', '#E8F4FA', '#EFE14D', '#3A9FF1', '#326DAB', '#FFA640', '#999999']);

    const getLegendElements = (): JSX.Element[] => {
        const legendElements: JSX.Element[] = [];
        props.data.forEach((element: {name: string; value: number; color: string;}, index: number) => {
            legendElements.push(
                <div className={styles.legendElement}
                    key={index}
                >
                    <div className={styles.circle}
                        style={{backgroundColor: element.color}}
                    ></div>
                    <div className={styles.text}>{element.name}</div>
                </div>
            );
        });
        return legendElements;
    };

    // const customizePoint = (point: any) => {
    //     var fillId: string = props.familyColors.get(point.argument)!;
    //     return { color: { fillId } };
    // }

    // const customizeText = (e: any) => {
    //     console.log(e);
    //     return '1';
    // };

    const customizeText = (e: any): string => {
        return e.valueText;
    };

    React.useEffect(() => {
        const newPalette: string[] = []; 
        props.data.forEach((element: {name: string; value: number; color: string;}) => {
            newPalette.push(element.color);
        });
        if (newPalette.length === 0) {
            newPalette.push('#FBFBFB');
        }
        setPalette(newPalette);
    }, [props.data]);

    return (
        <div className={styles.pieChart}>
            <div className={styles.content}>
                <div className={styles.additionalInfoRow}>
                    <div className={styles.beforePart}>
                        <div className={styles.chartName}>{props.chartName}</div>
                    </div>
                    <div className={styles.afterPart}>
                        {/* <button className={styles.extendButton}>
                            <ExtendIcon/>
                        </button> */}
                    </div>
                </div>
                <div className={styles.pieChartContainer}>
                    <PieChart
                        id="region-pie-chart-8981238731"
                        dataSource={props.data}
                        palette={palette}
                    >
                        <Series argumentField="name" valueField="value">
                            <Label visible={true} format={'percent'}  customizeText={customizeText}> 
                                <Connector visible={true} width={1}/>
                            </Label>
                        </Series>
                        <Legend
                            visible={false}
                            // verticalAlignment="top"
                            // horizontalAlignment="right"
                            // itemTextPosition="right"
                            // // customizeText={(e: any) => {console.log(e); console.log(props.data); console.log(e.pointIndex); console.log(props.data[e.pointIndex].name); return 'reds sssss sssss ssssss'}}
                            // font={{ weight: '500', size: '10px', color: '#07080B',  }} // Set the color for legend text
                            // markerTemplate={(legendItem: any, element: SVGGElement) => {
                            //     // console.log(legendItem);
                            //     // console.log(element);
                            //     const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                            //     circle.setAttribute("cx", "8"); // Center x
                            //     circle.setAttribute("cy", "8"); // Center y
                            //     circle.setAttribute("r", "8"); // Radius
                            //     circle.setAttribute("fill", legendItem.marker.fill); // Use the fill color from the legendItem marker
                            //     element.appendChild(circle); // Append the circle to the element
                            //     return element; // Return the SVG element
                            // }}
                        />
                    </PieChart>
                    <div className={styles.legend}>
                        {getLegendElements()}
                    </div>
                </div>
            </div>
        </div>
    );
};