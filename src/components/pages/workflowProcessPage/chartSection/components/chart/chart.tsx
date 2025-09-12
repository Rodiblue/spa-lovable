import React from 'react';
import styles from './chart.module.scss';
import { RootState } from '../../../../../../redux/reducers';
import { useSelector } from 'react-redux';
import { IChartSectionElement } from '../../../../../../redux/reducers/workflowProcessPage.reducer';
import TickIcon from './../../../../../../assets/icons/Tick-icon-20.svg?react';
import FileIcon from './../../../../../../assets/icons/file-icon-24.svg?react';
import StatusIcon from './../../../../../../assets/icons/Status-Icon-24.svg?react';

interface IChartProps {}

export const Chart: React.FC<IChartProps> = () => {
    // REDUX
    const isLoading: boolean = useSelector((state: RootState) => state.workflowProcessPage.isLoading);
    const chartSectionData: IChartSectionElement[] = useSelector((state: RootState) => state.workflowProcessPage.chartSectionData);

    const ChartContentComponent = (): JSX.Element[] => {
        const chartContent: JSX.Element[] = [];
        chartSectionData.forEach((value: IChartSectionElement, index: number) => {
            let RequestDataComponents: JSX.Element[] = [];
            const compare = (a: any, b: any) => {
                if ( a.message_count < b.message_count ) {
                    return -1;
                }
                if ( a.message_count > b.message_count ) {
                    return 1;
                }
                return 0;
            };
            const sortingRequestData: any[] = value.requestData.sort(compare);
            console.log(sortingRequestData[0].message_content)
            sortingRequestData.forEach((data) => {
                RequestDataComponents.push(
                    <div key={RequestDataComponents.length} className={styles['data-item']}>
                        <div className={styles['title-container']}>
                            <div className={styles['title']}>
                                <div className={styles['icon-container']}><FileIcon/></div>
                                <div className={styles['text']}>{data.message_count}</div>
                                <div className={styles['icon-container']}><StatusIcon/></div>
                            </div>
                        </div>
                        <div className={styles['description']}>
                            {data.message_count === 6 ? atob(data.message_content) : data.message_content}
                        </div>
                    </div>
                );
            });
            if (chartSectionData.length - 1 === index && isLoading) {
                RequestDataComponents = [];
                RequestDataComponents.push(
                    <div className={styles['awaiting-container']} key={RequestDataComponents.length}>
                        <div className={styles['loading-spinner']}></div>
                        <div className={styles['text']}>Please wait. Analysis in progress</div>
                    </div>
                );
            };
            chartContent.push(
                <div className={styles['request-block']} key={index}>
                    <div className={styles['request-text']}>
                        <div className={styles['icon-container']}>
                            <TickIcon/>
                        </div>
                        <div className={styles['text']}>{value.requestText}</div>
                    </div>
                    <div className={styles['request-data']}>
                        {RequestDataComponents}
                    </div>
                </div>
            );
        });
        return chartContent;
    };

    return (
        <div className={styles['chart']}>
            {ChartContentComponent()}
        </div>
    );
};