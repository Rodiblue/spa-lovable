import React from 'react';
import styles from './globalDecisionPool.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import ExportIcon from './../../../../assets/icons/export-20.svg?react';
import { SelectBox as CustomSelectBox } from './components/selectBox/selectBox';
import CheckIcon from './../../../../assets/icons/Check-18.svg?react';
import { DataGrid } from 'devextreme-react';
import { IDecisionPoolObject, IDecisionPoolState } from '../../../../redux/reducers/decisionPool.reducer';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import { decisionPoolConstants } from '../../../../redux/actions';

interface IGlobalDecisionPoolProps {};

export const GlobalDecisionPool: React.FC<IGlobalDecisionPoolProps> = () => {
    // REDUX
    const dispatch = useDispatch();
    const filteringDecisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).filteringDecisionPoolData);
    const selectedCategory: string = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).selectedCategory);
    const updateSelectedCategory = (selectedCategory: string) => {
        dispatch({type: decisionPoolConstants.UPDATE_SELECTED_CATEGORY, selectedCategory});
    };
    const categories: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).categories);
    const selectedWorkflow: string = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).selectedWorkflow);
    const updateSelectedWorkflow = (selectedWorkflow: string) => {
        dispatch({type: decisionPoolConstants.UPDATE_SELECTED_WORKFLOW, selectedWorkflow});
    };
    const workflows: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).workflows);
    // STATE
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const dataFiltering: {
        selectedCategory: string;
        isSelectedElementsVisible: boolean;
        isUnselectedElementsVisible: boolean;
    } = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).dataFiltering);
    const updateDataFiltering = (dataFiltering: {selectedCategory: string; isSelectedElementsVisible: boolean; isUnselectedElementsVisible: boolean;}) => {
        dispatch({type: decisionPoolConstants.UPDATE_DATA_FILTERING, dataFiltering});
    }
    const isSelectedElementsVisible: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isSelectedElementsVisible);
    const updateIsSelectedElementsVisible = (isSelectedElementsVisible: boolean) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_SELECTED_ELEMENTS_VISIBLE, isSelectedElementsVisible});
    };
    const isUnselectedElementsVisible: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isUnselectedElementsVisible);
    const updateIsUnselectedElementsVisible = (isUnselectedElementsVisible: boolean) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_UNSELECTED_ELEMENTS_VISIBLE, isUnselectedElementsVisible});
    };
    //

    const onCategoryChange = (element: string) => {
        updateSelectedCategory(element);
        updateDataFiltering({selectedCategory: element, isSelectedElementsVisible: dataFiltering.isSelectedElementsVisible, isUnselectedElementsVisible: dataFiltering.isUnselectedElementsVisible});
    };

    const onWorkflowChange = (element: string) => {
        updateSelectedWorkflow(element);
    };

    const onIsSelectedElementsVisibleChange = () => {
        updateDataFiltering({selectedCategory: dataFiltering.selectedCategory, isSelectedElementsVisible: !isSelectedElementsVisible, isUnselectedElementsVisible: dataFiltering.isUnselectedElementsVisible});
        updateIsSelectedElementsVisible(!isSelectedElementsVisible);
    };

    const onIsUnselectedElementsVisibleChange = () => {
        updateDataFiltering({selectedCategory: dataFiltering.selectedCategory, isSelectedElementsVisible: dataFiltering.isSelectedElementsVisible, isUnselectedElementsVisible: !isUnselectedElementsVisible});
        updateIsUnselectedElementsVisible(!isUnselectedElementsVisible);
    }

    // const getFilteringSelectedWorkflow = (element: string): string => {
    //     let splitedSelectedWorkflow: string[] = element.split('   ');
    //     if (splitedSelectedWorkflow.length > 1) {
    //         return splitedSelectedWorkflow[1];
    //     };
    //     return element;
    // };

    // const getFilteringWorkflows = (): string[] => {
    //     return workflows.map((element: string) => getFilteringSelectedWorkflow(element));
    // };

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
                                selectedElement={selectedWorkflow}
                                elements={workflows}
                                onSelectedElementChange={onWorkflowChange}
                                isWorkflowType={true}
                            />
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        <div className={styles['statistics-row']}>
                            <div className={styles['title']}>Show:</div>
                            <div className={styles['buttons-container']}>
                                <button className={`${styles['check-box-button']} ${isSelectedElementsVisible ? ` ${styles['checked']}` : ''}`}
                                    onClick={() => {onIsSelectedElementsVisibleChange()}}
                                >
                                    <div className={styles['icon-container']}>
                                        <CheckIcon/>
                                    </div>
                                    <div className={styles['text']}>Selected<div className={styles['counter']}>{`(100)`}</div></div>
                                </button>
                                <button className={`${styles['check-box-button']} ${isUnselectedElementsVisible ? ` ${styles['checked']}` : ''}`}
                                    onClick={() => {onIsUnselectedElementsVisibleChange()}}
                                >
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
                        dataSource={filteringDecisionPoolData}
                    ></DataGrid>
                </div>
            </div>
        </div>
    );
};