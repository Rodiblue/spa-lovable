import React from 'react';
import styles from './resultSection.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import { IElementType } from '../../../../redux/reducers/workflowProcessPage.reducer';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import FrameImg from './../../../../assets/img/frame-img.png';
import FileIcon from './../../../../assets/icons/file-icon-24.svg?react';
import StatusIcon from './../../../../assets/icons/Status-Icon-24.svg?react';
import { DataGrid } from 'devextreme-react';

interface IResultSectionProps {
}

export const ResultSection: React.FC<IResultSectionProps> = () => {
    // REDUX
    const isLoading: boolean = useSelector((state: RootState) => state.workflowProcessPage.isLoading);
    const resultSectionData: IElementType[] = useSelector((state: RootState) => state.workflowProcessPage.resultSectionData);

    const ContentComponents = (): JSX.Element[] => {
        const contentComponents: JSX.Element[] = [];
        console.log(resultSectionData)
        resultSectionData.forEach((value: IElementType, index: number) => {
            contentComponents.push(
                <div key={index} className={styles['data-item']}>
                    <div className={styles['title-container']}>
                        <div className={styles['title']}>
                            <div className={styles['icon-container']}><FileIcon/></div>
                            <div className={styles['text']}>{value.section_level_2}</div>
                            <div className={styles['icon-container']}><StatusIcon/></div>
                        </div>
                    </div>
                    <div className={styles['unit-data']}>
                        <div className={styles['table-border']}>
                            <div className={styles['table-area']}>
                                <DataGrid
                                    className={styles['table-grid']}
                                    dataSource={value.section_level_2_value.top_cross_sell_opportunities}
                                    showBorders={true}
                                    scrolling={{ mode: 'virtual' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        });
        return contentComponents;
    };

    React.useEffect(() => {
        console.log('Result section data:', resultSectionData);
    }, [resultSectionData]);

    const LoaderComponent = (): JSX.Element => {
        return (
            <div className={styles['loading']}>
                <div className={styles['img-container']}>
                    <img src={FrameImg} alt="Loading" />
                </div>
                <span>Preparing...</span>
            </div>
        );
    };

    return (
        <div className={styles['result-section']}>
            <div className={styles['header']}>
                <div className={styles['before-part']}>
                    <div className={styles['title']}>Result</div>
                </div>
                <div className={styles['after-part']}>
                    <MynrButton
                        buttonSize='XS'
                        text="Export"
                        buttonColor="primary-color"
                        buttonStyle="secondary"
                        onClick={() => {
                            console.log('Export button clicked');
                        }}
                    />
                    <MynrButton
                        buttonSize='XS'
                        text="Create as workflow"
                        buttonColor="primary-color"
                        buttonStyle="primary"
                        onClick={() => {
                            console.log('Create as workflow button clicked');
                        }}
                    />
                </div>
            </div>
            <div className={styles['content']}>
                {isLoading ? <LoaderComponent /> : ContentComponents()}
            </div>
        </div>
    );
};