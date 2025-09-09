import React from 'react';
import styles from './globalDecisionPool.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import ExportIcon from './../../../../assets/icons/export-20.svg?react';
import { SelectBox as CustomSelectBox } from './components/selectBox/selectBox';
import CheckIcon from './../../../../assets/icons/Check-18.svg?react';
import { DataGrid } from 'devextreme-react';
import { workflowProcessPageTestData } from '../../workflowProcessPage/testData';

interface IGlobalDecisionPoolProps {};

export const GlobalDecisionPool: React.FC<IGlobalDecisionPoolProps> = () => {
    // STATE
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');
    const [categories, setCategories] = React.useState<string[]>(['Category 1', 'Category 2', 'Category 3']);
    const [isLoading, setIsLoading] = React.useState<boolean>(false);

    const onCategoryChange = (element: string) => {
        console.log(element)    
        setSelectedCategory(element);
    }

    const ExportButton = React.useMemo(() => {
        return (
            <MynrButton
                text='Export'
                buttonStyle='secondary'
                buttonColor='primary-color'
                onClick={() => {}}
                icon={<ExportIcon/>}
                iconPosition='after'
                buttonSize='XS'
            />
        );
    }, []);

    return (
        <div className={styles['global-decision-pool']}>
            <div className={styles['tools-section']}>
                <div className={styles['info-row']}>
                    <div className={styles['before-part']}>
                        <div className={styles['title']}>Data filters</div>
                        <div className={styles['total-elements-counter']}>
                            <div className={styles['text']}>Total items:</div>
                            <div className={styles['count']}>0</div>
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        {ExportButton}
                    </div>
                </div>
                <div className={styles['filtering-row']}>
                    <div className={styles['before-part']}>
                        <div className={styles['select-box-container']}>
                            <div className={styles['text']}>{`Categories (${categories.length})`}</div>
                            <CustomSelectBox
                                id='categories-select-box-120809'
                                selectedElement={selectedCategory}
                                elements={categories}
                                onSelectedElementChange={onCategoryChange}
                            />
                        </div>
                        <div className={styles['select-box-container']}>
                            <div className={styles['text']}>{`Workflows (3)`}</div>
                            <CustomSelectBox
                                id='workflow-select-box-120809'
                                selectedElement={selectedCategory}
                                elements={categories}
                                onSelectedElementChange={onCategoryChange}
                            />
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        <div className={styles['statistics-row']}>
                            <div className={styles['title']}>Show:</div>
                            <div className={styles['buttons-container']}>
                                <button className={`${styles['check-box-button']} ${true ? ` ${styles['checked']}` : ''}`}>
                                    <div className={styles['icon-container']}>
                                        <CheckIcon/>
                                    </div>
                                    <div className={styles['text']}>Selected<div className={styles['counter']}>{`(100)`}</div></div>
                                </button>
                                <button className={`${styles['check-box-button']} ${false ? ` ${styles['checked']}` : ''}`}>
                                    <div className={styles['icon-container']}>
                                        <CheckIcon/>
                                    </div>
                                    <div className={styles['text']}>Unselected <div className={styles['counter']}>{`(140)`}</div></div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles['table-border-container']}>
                <div className={styles['table-container']}>
                    <DataGrid
                        width={'100%'}
                        height={'100%'}
                        showBorders={true}
                        dataSource={workflowProcessPageTestData}
                    ></DataGrid>
                </div>
            </div>
        </div>
    );
};