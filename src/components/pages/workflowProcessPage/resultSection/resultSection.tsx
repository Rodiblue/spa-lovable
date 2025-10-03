import React from 'react';
import styles from './resultSection.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import FrameImg from './../../../../assets/img/frame-img.png';
import FileIcon from './../../../../assets/icons/file-icon-24.svg?react';
import StatusIcon from './../../../../assets/icons/Status-Icon-24.svg?react';
import { DataGrid } from 'devextreme-react';

interface IResultSectionProps {
    setIsAddTableVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ResultSection: React.FC<IResultSectionProps> = (props) => {
    // REDUX
    const isLoading: boolean = useSelector((state: RootState) => state.workflowProcessPage.isLoading);
    const resultSectionData: any[] = useSelector((state: RootState) => state.workflowProcessPage.resultSectionData);
    // STATE

    const onExportButtonClick = () => {
        if (!isLoading && resultSectionData.length !== 0) {
            let exportData: string | string[] = [];
            const headerRow: string[] = [];
            Object.keys(resultSectionData[0]).forEach((key: any, index: number) => {
                if (index !== 6) {
                    headerRow.push(key);
                }
            });
            exportData.push(headerRow.join(','));
            for (const row of resultSectionData) {
                const newRow: string[] = [];
                Object.values(row).forEach((value: any, index: number) => {
                    if (index !== 6) {
                        newRow.push(value);
                    }
                });
                exportData.push(newRow.join(','));
            }
            exportData = exportData.join('\n');
            const CSVFile = new Blob([exportData], { type: 'text/csv' });
            let temp_link = document.createElement('a');
            temp_link.download = "Result_Data.csv";
            let url = window.URL.createObjectURL(CSVFile);
            temp_link.href = url;
            temp_link.style.display = "none";
            document.body.appendChild(temp_link);
            temp_link.click();
            document.body.removeChild(temp_link);
        }
    };

    const ContentComponents = (): JSX.Element[] => {
        const contentComponents: JSX.Element[] = [];
        // resultSectionData.forEach((value: any, index: number) => {
        //     contentComponents.push(
        //         <div key={index} className={styles['data-item']}>
        //             <div className={styles['title-container']}>
        //                 <div className={styles['title']}>
        //                     <div className={styles['icon-container']}><FileIcon/></div>
        //                     <div className={styles['text']}>{value.}</div>
        //                     <div className={styles['icon-container']}><StatusIcon/></div>
        //                 </div>
        //             </div>
        //             <div className={styles['unit-data']}>
        //                 <div className={styles['table-border']}>
        //                     <div className={styles['table-area']}>
        //                         <DataGrid
        //                             className={styles['table-grid']}
        //                             dataSource={value.section_level_2_value.top_cross_sell_opportunities}
        //                             showBorders={true}
        //                             scrolling={{ mode: 'virtual' }}
        //                         />
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     );
        // });
        contentComponents.push(
            <div className={styles['data-item']}
                key={0}
            >
                <div className={styles['title-container']}>
                    <div className={styles['title']}>
                        <div className={styles['icon-container']}><FileIcon/></div>
                        <div className={styles['text']}>{resultSectionData.length !== 0 ? resultSectionData[0].description : 'No data'}</div>
                        <div className={styles['icon-container']}><StatusIcon/></div>
                    </div>
                </div>
                <div className={styles['unit-data']}>
                    <div className={styles['table-border']}>
                        <div className={styles['table-area']}>
                            <DataGrid
                                id={'result-section-table-299832'}
                                className={styles['table-grid']}
                                dataSource={resultSectionData}
                                showBorders={true}
                                scrolling={{ mode: 'standard' }}
                                columnAutoWidth={true}
                            />
                        </div>
                    </div>
                </div>
            </div>
        );
        return contentComponents;
    };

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
        <>
            <div className={styles['result-section']}>
                <div className={styles['header']}>
                    <div className={styles['before-part']}>
                        <div className={styles['title']}>Result</div>
                    </div>
                    <div className={styles['after-part']}>
                        <MynrButton
                            buttonSize='XS'
                            text="Add to decision pool"
                            buttonColor="primary-color"
                            buttonStyle="primary"
                            onClick={() => {
                                props.setIsAddTableVisible(isAddTableVisible => !isAddTableVisible);
                            }}
                        />
                        <MynrButton
                            buttonSize='XS'
                            text="Export"
                            buttonColor="primary-color"
                            buttonStyle="secondary"
                            onClick={onExportButtonClick}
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
        </>
    );
};