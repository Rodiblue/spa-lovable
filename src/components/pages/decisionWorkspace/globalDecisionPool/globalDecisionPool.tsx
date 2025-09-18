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
import { Column } from 'devextreme-react/cjs/data-grid';
import TrashIcon from './../../../../assets/icons/Trash-14.svg?react';

interface IGlobalDecisionPoolProps {};

export const GlobalDecisionPool: React.FC<IGlobalDecisionPoolProps> = () => {
    // REDUX
    const dispatch = useDispatch();
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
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
    const dataInfo: {selectedItemsAmount: number; unselectedItemsAmount: number;} = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).dataInfo);
    // STATE
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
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

    const impactHeaderCellRender = (element: any) => {
        return (
            <div className={`${styles['impact-check-box']} ${dataInfo.unselectedItemsAmount === 0 ? styles['checked'] : ''}`}>
                <div className={styles['icon-container']}>
                    <CheckIcon/>
                </div>
            </div>
        );
    };

    const impactCellRender = (element: any) => {
        return (
            <div className={`${styles['impact-check-box']} ${element.value === 'true' ? styles['checked'] : ''}`}>
                <div className={styles['icon-container']}>
                    <CheckIcon/>
                </div>
            </div>
        );
    };

    const deleteHeaderCellRender = (element: any) => {
        return (
            <button className={`${styles['delete-button']} ${styles['header-delete-button']}`}>
                <TrashIcon/>
            </button>
        );
    };

    const deleteCellRender = (element: any) => {
        return (
            <button className={styles['delete-button']}>
                <TrashIcon/>
            </button>
        );
    };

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
                            <div className={styles['count']}>{decisionPoolData.length}</div>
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
                                    <div className={styles['text']}>Selected<div className={styles['counter']}>{`(${dataInfo.selectedItemsAmount})`}</div></div>
                                </button>
                                <button className={`${styles['check-box-button']} ${isUnselectedElementsVisible ? ` ${styles['checked']}` : ''}`}
                                    onClick={() => {onIsUnselectedElementsVisibleChange()}}
                                >
                                    <div className={styles['icon-container']}>
                                        <CheckIcon/>
                                    </div>
                                    <div className={styles['text']}>Unselected <div className={styles['counter']}>{`(${dataInfo.unselectedItemsAmount})`}</div></div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles['table-border-container']}>
                <div className={styles['table-container']}>
                    <DataGrid
                        id={'global-decision-pool-table'}
                        width={'100%'}
                        height={'100%'}
                        showBorders={false}
                        dataSource={filteringDecisionPoolData}
                    >
                        <Column
                            allowSorting={false}
                            allowFiltering={true}
                            allowSearch={false}
                            caption={'Impact'}
                            dataField={'impact'}
                            alignment="left"
                            sortOrder={'asc'}
                            cellRender={impactCellRender}
                            headerCellRender={impactHeaderCellRender}
                            width={'44px'}
                        />
                        <Column
                            allowFiltering={true}
                            allowSearch={true}
                            caption={'Object ID'}
                            dataField={'object_id'}
                            alignment="left"
                            sortOrder={'asc'}
                            // cellRender={objectIdCellRender}
                            // headerCellRender={impactHeaderCellRender}
                        />
                        <Column
                            allowFiltering={true}
                            allowSearch={true}
                            caption={'Entity'}
                            dataField={'entity'}
                            alignment="left"
                            sortOrder={'asc'}
                            // cellRender={objectIdCellRender}
                            // headerCellRender={impactHeaderCellRender}
                        />
                        <Column
                            width={'44px'}
                            allowSorting={false}
                            allowFiltering={true}
                            allowSearch={false}
                            caption={'Delete'}
                            dataField={''}
                            alignment="left"
                            sortOrder={'asc'}
                            cellRender={deleteCellRender}
                            headerCellRender={deleteHeaderCellRender}
                        />
                    </DataGrid>
                </div>
            </div>
        </div>
    );
};