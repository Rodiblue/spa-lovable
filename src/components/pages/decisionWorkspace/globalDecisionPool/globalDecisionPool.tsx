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
import { Column, DataGridRef, FilterRow, Pager, Paging, Selection } from 'devextreme-react/cjs/data-grid';
import TrashIcon from './../../../../assets/icons/Trash-14.svg?react';
import { useStatsigClient } from '@statsig/react-bindings';

interface IGlobalDecisionPoolProps {};

export const GlobalDecisionPool: React.FC<IGlobalDecisionPoolProps> = () => {
    const dataGridRef: React.Ref<DataGridRef<any, any>> = React.createRef();
    const { client } = useStatsigClient();
    // REDUX
    const dispatch = useDispatch();
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const filteringDecisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).filteringDecisionPoolData);
    const selectedCategory: string = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).selectedCategory);
    const updateSelectedCategory = (selectedCategory: string) => {
        dispatch({type: decisionPoolConstants.UPDATE_SELECTED_CATEGORY, selectedCategory});
    };
    const categories: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).categories);
    // const selectedWorkflow: string = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).selectedWorkflow);
    // const updateSelectedWorkflow = (selectedWorkflow: string) => {
    //     dispatch({type: decisionPoolConstants.UPDATE_SELECTED_WORKFLOW, selectedWorkflow});
    // };
    // const workflows: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).workflows);
    const dataFiltering: {selectedCategory: string; isSelectedElementsVisible: boolean; isUnselectedElementsVisible: boolean;} = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).dataFiltering);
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
    // const elementsForRemoval: IDecisionPoolObject[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).elementsForRemoval);
    const updateElementsForRemoval = (elementsForRemoval: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_ELEMENTS_FOR_REMOVAL, elementsForRemoval});
    }
    // const elementsForChangingStatus: IDecisionPoolObject[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).elementsForChangingStatus);
    const updateElementsForChangingStatus = (elementsForChangingStatus: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_ELEMENTS_FOR_CHANGING_STATUS, elementsForChangingStatus});
    }
    const isDataUpdating: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDataUpdating);
    // STATE
    //

    const onCellClick = (data: any) => {
        if (data.columnIndex === 3) {
            if (data.rowType === 'header') {
                updateElementsForRemoval(filteringDecisionPoolData);
            }
            else if (data.rowType === 'data') {
                let isNeedToUseSelectedElements: boolean = true;
                dataGridRef.current!.instance().getSelectedRowsData().forEach((selected_element: any) => {
                    if (data.data._uuid === selected_element._uuid) {
                        isNeedToUseSelectedElements = false;
                    }
                });
                var decisionPoolElements: IDecisionPoolObject[] = [];
                if (!isNeedToUseSelectedElements) {
                    dataGridRef.current!.instance().getSelectedRowsData().forEach((selected_element: any) => {
                        decisionPoolElements.push(selected_element);
                    });
                }
                else {
                    decisionPoolElements = [data.data];
                }
                updateElementsForRemoval(decisionPoolElements);
            }
        }
        else if (data.columnIndex === 0) {
            if (data.rowType === 'header') {
                const updated_mas: any[] = [];
                if (dataInfo.unselectedItemsAmount === 0) {
                    for (const decisionPoolObject of filteringDecisionPoolData) {
                        const copy_obj: any = {...decisionPoolObject};
                        copy_obj.impact = 'false';
                        updated_mas.push(copy_obj);
                    }
                }
                else {
                    for (const decisionPoolObject of filteringDecisionPoolData) {
                        const copy_obj: any = {...decisionPoolObject};
                        copy_obj.impact = 'true';
                        updated_mas.push(copy_obj);
                    }
                }
                updateElementsForChangingStatus(updated_mas);
            }
            else if (data.rowType === 'data') {
                const updated_mas: IDecisionPoolObject[] = [];
                let elemenToUpdate: IDecisionPoolObject[] = [];
                let is_need_to_add: boolean = true;
                dataGridRef.current!.instance().getSelectedRowsData().forEach((element: IDecisionPoolObject) => {
                    if (element._uuid === data.data._uuid) {
                        is_need_to_add = false;
                    }
                });
                if (is_need_to_add) {
                    elemenToUpdate.push(data.data);
                }
                else {
                    elemenToUpdate = dataGridRef.current!.instance().getSelectedRowsData();
                }
                for (const decisionPoolObject of elemenToUpdate) {
                    const copy_obj: IDecisionPoolObject = {...decisionPoolObject};
                    if (copy_obj.impact === 'false') {
                        copy_obj.impact = 'true';
                    }
                    else {
                        copy_obj.impact = 'false'
                    }
                    updated_mas.push(copy_obj);
                }
                updateElementsForChangingStatus(updated_mas);
            }
        }
    };

    const onExportButtonClick = () => {
        if (!isDataUpdating && filteringDecisionPoolData.length !== 0) {
            client.logEvent("export_exel_file_of_selected_elements_from_decision_pool", filteringDecisionPoolData.length, {});
            let exportData: string | string[] = [];
            const headerRow: string[] = [];
            Object.keys(filteringDecisionPoolData[0]).forEach((key: any, index: number) => {
                if (index !== 6) {
                    headerRow.push(key);
                }
            });
            exportData.push(headerRow.join(','));
            for (const row of filteringDecisionPoolData) {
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
            temp_link.download = "Decision_Pool_Data.csv";
            let url = window.URL.createObjectURL(CSVFile);
            temp_link.href = url;
            temp_link.style.display = "none";
            document.body.appendChild(temp_link);
            temp_link.click();
            document.body.removeChild(temp_link);

        }
    };

    const onCategoryChange = (element: string) => {
        updateSelectedCategory(element);
        client.logEvent("change_category_in_decision_pool", element, {last_selected_category: selectedCategory});
        updateDataFiltering({selectedCategory: element, isSelectedElementsVisible: dataFiltering.isSelectedElementsVisible, isUnselectedElementsVisible: dataFiltering.isUnselectedElementsVisible});
    };

    // const onWorkflowChange = (element: string) => {
    //     updateSelectedWorkflow(element);
    // };

    const onIsSelectedElementsVisibleChange = () => {
        updateDataFiltering({selectedCategory: dataFiltering.selectedCategory, isSelectedElementsVisible: !isSelectedElementsVisible, isUnselectedElementsVisible: dataFiltering.isUnselectedElementsVisible});
        updateIsSelectedElementsVisible(!isSelectedElementsVisible);
    };

    const onIsUnselectedElementsVisibleChange = () => {
        updateDataFiltering({selectedCategory: dataFiltering.selectedCategory, isSelectedElementsVisible: dataFiltering.isSelectedElementsVisible, isUnselectedElementsVisible: !isUnselectedElementsVisible});
        updateIsUnselectedElementsVisible(!isUnselectedElementsVisible);
    }

    const impactHeaderCellRender = () => {
        return (
            <div className={`${styles['impact-check-box']} ${styles['header-impact-check-box']} ${dataInfo.unselectedItemsAmount === 0 ? styles['checked'] : ''}`}>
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

    const deleteHeaderCellRender = () => {
        return (
            <button className={`${styles['delete-button']} ${styles['header-delete-button']}`}>
                <div className={styles['icon-container']}>
                    <TrashIcon/>
                </div>
            </button>
        );
    };

    const deleteCellRender = () => {
        return (
            <button className={styles['delete-button']}>
                <div className={styles['icon-container']}>
                    <TrashIcon/>
                </div>
            </button>
        );
    };

    const objectIdCellRender = (e: any) => {
        return (
            <div className={styles['object-id-cell']}>{e.value}</div>
        );
    };

    const entityCellRender = (e: any) => {
        return (
            <div className={styles['entity-cell']}>{e.value}</div>
        );
    };

    const ExportButton = React.useMemo(() => {
        return (
            <MynrButton
                text='Export'
                buttonStyle='secondary'
                buttonColor='primary-color'
                onClick={onExportButtonClick}
                icon={<ExportIcon/>}
                iconPosition='after'
                buttonSize='XS'
            />
        );
    }, []);

    const TableLoader = React.useMemo(() => {
        if (isDataUpdating) {
            return (
                <div className={styles['loading-space']}>
                    <div className={styles['loader-container']}>
                        <div className={styles['loading-text']}>Loading</div>
                        <div className={styles['loading-line-one']}></div>
                        <div className={styles['loading-line-two']}></div>
                    </div>
                </div>
            );
        }
        else {
            return (<></>);
        }
    }, [isDataUpdating]);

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
                        {/* <div className={styles['select-box-container']}>
                            <div className={styles['text']}>{`Workflows (3)`}</div>
                            <CustomSelectBox
                                id='workflow-select-box-120809'
                                selectedElement={selectedWorkflow}
                                elements={workflows}
                                onSelectedElementChange={onWorkflowChange}
                                isWorkflowType={true}
                            />
                        </div> */}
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
                    {TableLoader}
                    <DataGrid
                        ref={dataGridRef}
                        id={'global-decision-pool-table'}
                        width={'100%'}
                        height={'100%'}
                        showBorders={false}
                        dataSource={filteringDecisionPoolData}
                        onCellClick={onCellClick}
                    >
                        <Paging defaultPageSize={50}/>
                        <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[20, 50, 100, 500]} showInfo={true}></Pager>
                        <FilterRow visible={true} />
                        <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
                        <Column
                            allowSorting={false}
                            allowFiltering={false}
                            allowSearch={false}
                            caption={'Impact'}
                            dataField={'impact'}
                            alignment="left"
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
                            sortOrder={undefined}
                            cellRender={objectIdCellRender}
                            // headerCellRender={impactHeaderCellRender}
                        />
                        <Column
                            allowFiltering={true}
                            allowSearch={true}
                            caption={'Entity'}
                            dataField={'entity'}
                            alignment="left"
                            sortOrder={undefined}
                            cellRender={entityCellRender}
                            // headerCellRender={impactHeaderCellRender}
                        />
                        <Column
                            width={'44px'}
                            allowSorting={false}
                            allowFiltering={false}
                            allowSearch={false}
                            caption={'Delete'}
                            dataField={''}
                            alignment="left"
                            sortOrder={undefined}
                            cellRender={deleteCellRender}
                            headerCellRender={deleteHeaderCellRender}
                        />
                    </DataGrid>
                </div>
            </div>
        </div>
    );
};