import React from 'react';
import styles from './addTable.module.scss';
import { MynrButton } from '../../../../../templates/mynrButton/mynrButton';
import BoxArrowDownIcon from './../../../../../../assets/sideMenu/BoxArrowDown-20.svg?react';
import CloseIcon from './../../../../../../assets/sideMenu/remove-16.svg?react';
import PlusIcon from './../../../../../../assets/sideMenu/plus-20.svg?react';
import { SelectBox as CustomSelectBox } from './../../../../decisionWorkspace/globalDecisionPool/components/selectBox/selectBox';
import ExportIcon from './../../../../../../assets/icons/export-20.svg?react';
import { DataGrid } from 'devextreme-react';
import { Column, DataGridRef, FilterRow, Pager, Paging, Selection } from 'devextreme-react/cjs/data-grid';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../../redux/reducers';
import { IDecisionPoolObject } from '../../../../../../redux/reducers/decisionPool.reducer';
import { CreateCategoryPopup } from './components/createCategoryPopup/createCategoryPopup';
import CheckIcon from './../../../../../../assets/icons/Check-18.svg?react';
import { dataService } from '../../../../../../services';
import { IWorkspace } from '../../../../../../models';
import { decisionPoolConstants } from '../../../../../../redux/actions';

interface IAddTableProps {
    isAddTableVisible: boolean;
    setIsAddTableVisible: React.Dispatch<React.SetStateAction<boolean>>;
};

export const AddTable: React.FC<IAddTableProps> = (props) => {
    const dataGridRef: React.Ref<DataGridRef<any, any>> = React.createRef();
    // REDUX
    const dispatch = useDispatch();
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const updateDecisionPoolData = (decisionPoolData: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    };
    const resultSectionData: any[] = useSelector((state: RootState) => state.workflowProcessPage.resultSectionData);
    const updateIsDecisionPoolDataChanged = () => {
        const isDecisionPoolDataChanged: Object = {};
        dispatch({type: decisionPoolConstants.UPDATE_IS_DECISION_POOL_DATA_CHANGED, isDecisionPoolDataChanged});
    };
    // STATE
    const [decisionPoolCategories, setDecisionPoolCategories] = React.useState<string[]>([]);
    const [selectedDecisionPoolCategory, setSelectedDecisionPoolCategory] = React.useState<string>('');
    const [columnNames, setColumnNames] = React.useState<string[]>([]);
    const [isCreateCategoryPopupVisible, setIsCreateCategoryPopupVisible] = React.useState<boolean>(false);
    const [existingSelectedCategoryDecisionPoolData, setExistingSelectedCategoryDecisionPoolData] = React.useState<Map<string, IDecisionPoolObject>>(new Map());
    const [filteringResultSectionData, setFilteringResultSectionData] = React.useState<any[]>([]);
    const [isSelectedElementsVisible, setIsSelectedElementsVisible] = React.useState<boolean>(true);
    const [isUnselectedElementsVisible, setIsUnselectedElementsVisible] = React.useState<boolean>(true);
    const [elementTypeAmounts, setElementTypeAmounts] = React.useState<{selectedItemsAmount: number; unselectedItemsAmount: number;}>({selectedItemsAmount: 0, unselectedItemsAmount: 0});

    const onChangeSelctedCategoryClick = (element: string) => {
        setSelectedDecisionPoolCategory(element);
    }

    const createNewDecisionPoolCategory = (newCategoryName: string) => {
        setSelectedDecisionPoolCategory(newCategoryName);
        const newDecisionPoolCategoryNames: string[] = [...decisionPoolCategories];
        newDecisionPoolCategoryNames.push(newCategoryName);
        setDecisionPoolCategories(newDecisionPoolCategoryNames);
    };

    const onCreateCategoryPopupClick = () => {
        setIsCreateCategoryPopupVisible(value => !value);
    };

    const impactCellRender = (element: any) => {
        return (
            <div className={`${styles['impact-check-box']} ${existingSelectedCategoryDecisionPoolData.has(element.data.entity_id) ? styles['checked'] : ''}`}>
                <div className={styles['icon-container']}>
                    <CheckIcon/>
                </div>
            </div>
        );
    };

    const objectIdCellRender = (e: any) => {
        return (
            <div className={styles['object-id-cell']}>{e.value}</div>
        );
    };

    const onCloseButtonclick = () => {
        props.setIsAddTableVisible(value => !value);
    };

    const onIsSelectedElementsVisibleChange = () => {
        updateFilteringDecisionPolData(!isSelectedElementsVisible);
        setIsSelectedElementsVisible(value => !value);
    };

    const onIsUnselectedElementsVisibleChange = () => {
        updateFilteringDecisionPolData(isSelectedElementsVisible, !isUnselectedElementsVisible);
        setIsUnselectedElementsVisible(value => !value);
    }

    const onExportButtonClick = () => {
        // if (!isDataUpdating && filteringDecisionPoolData.length !== 0) {
        //     let exportData: string | string[] = [];
        //     const headerRow: string[] = [];
        //     Object.keys(filteringDecisionPoolData[0]).forEach((key: any, index: number) => {
        //         if (index !== 6) {
        //             headerRow.push(key);
        //         }
        //     });
        //     exportData.push(headerRow.join(','));
        //     for (const row of filteringDecisionPoolData) {
        //         const newRow: string[] = [];
        //         Object.values(row).forEach((value: any, index: number) => {
        //             if (index !== 6) {
        //                 newRow.push(value);
        //             }
        //         });
        //         exportData.push(newRow.join(','));
        //     }
        //     exportData = exportData.join('\n');
        //     const CSVFile = new Blob([exportData], { type: 'text/csv' });
        //     let temp_link = document.createElement('a');
        //     temp_link.download = "Example.csv";
        //     let url = window.URL.createObjectURL(CSVFile);
        //     temp_link.href = url;
        //     temp_link.style.display = "none";
        //     document.body.appendChild(temp_link);
        //     temp_link.click();
        //     document.body.removeChild(temp_link);

        // }
    };

    const TableColumns = () => {
        const tableColumns: JSX.Element[] = [];
        console.log(resultSectionData)
        tableColumns.push (
            <Column
                key={0}
                allowSorting={false}
                allowFiltering={false}
                allowSearch={false}
                caption={''}
                dataField={'impact'}
                alignment="left"
                cellRender={impactCellRender}
                width={'44px'}
            />
        );
        console.log(columnNames)
        columnNames.forEach((columnName: string, index: number) => {
            switch (columnName) {
                case 'id':
                    tableColumns.push(
                        <Column
                            key={index + 1}
                            allowFiltering={true}
                            allowSearch={true}
                            caption={'ID'}
                            dataField={columnName}
                            alignment="left"
                            sortOrder={undefined}
                            // cellRender={entityCellRender}
                            // headerCellRender={impactHeaderCellRender}
                        />
                    );
                    break;
                case 'entity':
                    tableColumns.push(
                        <Column
                            allowFiltering={true}
                            allowSearch={true}
                            caption={'Entity'}
                            dataField={columnName}
                            alignment="left"
                            sortOrder={undefined}
                            // cellRender={entityCellRender}
                            // headerCellRender={impactHeaderCellRender}
                        />
                    );
                    break;
                case 'entity_id':
                    tableColumns.push(
                        <Column
                            allowFiltering={true}
                            allowSearch={true}
                            caption={'Object ID'}
                            dataField={columnName}
                            alignment="left"
                            sortOrder={undefined}
                            cellRender={objectIdCellRender}
                            // headerCellRender={impactHeaderCellRender}
                        />
                    );
                    break;
                default:
                    tableColumns.push(
                        <Column
                            allowFiltering={true}
                            allowSearch={true}
                            caption={columnName}
                            dataField={columnName}
                            alignment="left"
                            sortOrder={undefined}
                            // cellRender={entityCellRender}
                            // headerCellRender={impactHeaderCellRender}
                        />
                    );
            }
        });
        return tableColumns;
    };

    // const CreateCategoryPopupComponent = React.useMemo(() => {
    //     if (!isCreateCategoryPopupVisible) {
    //             <CreateCategoryPopup
    //                 setIsCreateCategoryPopupVisible={setIsCreateCategoryPopupVisible}
    //                 decisionPoolCategories={decisionPoolCategories}
    //             />
    //     }
    //     else {
    //         return (<></>);
    //     }
    // }, [isCreateCategoryPopupVisible, decisionPoolCategories, setIsCreateCategoryPopupVisible]);

    const TableLoader = React.useMemo(() => {
        if (false) {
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
    }, []);

    const addElementsIntoDecisionPool = async () => {
        console.log(dataGridRef.current!.instance().getSelectedRowsData());
        const newElementsToAdd: {
            basket_id: string;
            object_id: string;
            entity: string;
            source: string;
            category: string;
            main_entity: string;
            impact: string;
        }[] = [];
        dataGridRef.current!.instance().getSelectedRowsData().forEach((element: any) => {
            if (!existingSelectedCategoryDecisionPoolData.has(element.entity_id)) {
                newElementsToAdd.push(
                    {
                        basket_id: '9389201   Workflow-proccess',
                        object_id: element.entity_id,
                        entity: element.entity,
                        source: 'workflow-proccess',
                        category: selectedDecisionPoolCategory,
                        main_entity: '',
                        impact: 'false'
                    }
                );
            }
        });
        console.log(newElementsToAdd)
        const answer: any = await dataService.insertUserdatabaseDataRows(selectedWorkspace!.id, 'decision_pool', newElementsToAdd);
        console.log(answer);
        // const newSource: IDecisionPoolObject[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'decision_pool');
        // updateDecisionPoolData(newSource);
        updateIsDecisionPoolDataChanged();
    };

    const updateElementsTypeAmount = () => {
        const newElementTypeAmounts: {selectedItemsAmount: number; unselectedItemsAmount: number;} = {selectedItemsAmount: 0, unselectedItemsAmount: 0};
        resultSectionData.forEach((element: any) => {
            if (existingSelectedCategoryDecisionPoolData.has(element.entity_id)) {
                newElementTypeAmounts.selectedItemsAmount += 1;
            }
            else {
                newElementTypeAmounts.unselectedItemsAmount += 1;
            }
        });
        setElementTypeAmounts(newElementTypeAmounts);
    };

    const updateFilteringDecisionPolData = (is_createCategoryPopupVisible?: boolean, is_unselectedElementsVisible?: boolean) => {
        const newFilteringResultSectionData: any[] = [];
        resultSectionData.forEach((element: any) => {
            if ((is_createCategoryPopupVisible && existingSelectedCategoryDecisionPoolData.has(element.entity_id))
                || (is_unselectedElementsVisible && !existingSelectedCategoryDecisionPoolData.has(element.entity_id))) {
                    newFilteringResultSectionData.push(element);
            }
        });
        setFilteringResultSectionData(newFilteringResultSectionData);
    };

    React.useEffect(() => {
        const newExistingSelectedCategoryDecisionPoolData: Map<string, IDecisionPoolObject> = new Map();
        decisionPoolData.forEach((element: IDecisionPoolObject) => {
            if (element.category === selectedDecisionPoolCategory) {
                newExistingSelectedCategoryDecisionPoolData.set(element.object_id, element);
            }
        });
        setExistingSelectedCategoryDecisionPoolData(newExistingSelectedCategoryDecisionPoolData);
        //
        const newElementTypeAmounts: {selectedItemsAmount: number; unselectedItemsAmount: number;} = {selectedItemsAmount: 0, unselectedItemsAmount: 0};
        resultSectionData.forEach((element: any) => {
            if (newExistingSelectedCategoryDecisionPoolData.has(element.entity_id)) {
                newElementTypeAmounts.selectedItemsAmount += 1;
            }
            else {
                newElementTypeAmounts.unselectedItemsAmount += 1;
            }
        });
        setElementTypeAmounts(newElementTypeAmounts);
    }, [selectedDecisionPoolCategory]);
    React.useEffect(() => {
        const decisionPoolCategoriesSet: Set<string> = new Set();
        decisionPoolData.forEach((element: IDecisionPoolObject) => {
            decisionPoolCategoriesSet.add(element.category);
        });
        console.log(decisionPoolCategoriesSet)
        console.log(Array.from(decisionPoolCategoriesSet))
        const newDecisionPoolCategoriesArray: string[] = Array.from(decisionPoolCategoriesSet);
        setDecisionPoolCategories(newDecisionPoolCategoriesArray);
        //
        const column_names: string[] = [];
        if (resultSectionData.length !== 0) {
            Object.keys(resultSectionData[0]).forEach((name: string) => {
                if (name !== '_uuid' && name !== 'description' && name !== 'notes') {
                    column_names.push(name);
                }
            });
        }
        setColumnNames(column_names);
        setIsSelectedElementsVisible(true);
        setIsUnselectedElementsVisible(true);
        setFilteringResultSectionData(resultSectionData);
    }, []);

    return (
        <div className={styles['add-table-space']}
            onClick={onCloseButtonclick}
        >
            <div className={styles['add-table-container']}
                onClick={(e: React.MouseEvent<HTMLElement>) => {e.stopPropagation()}}
            >
                <div className={styles['add-table']}>
                    <div className={styles['header']}>
                        <div className={styles['before-part']}>
                            <div className={styles['popup-icon-container']}>
                                <BoxArrowDownIcon/>
                            </div>
                            <div className={styles['title']}>Add elements to Decision pool</div>
                        </div>
                        <div className={styles['after-part']}>
                            <button className={styles['close-button']}
                                onClick={onCloseButtonclick}
                            >
                                <CloseIcon/>
                            </button>
                        </div>
                    </div>
                    <div className={styles['tools-row']}>
                        <div className={styles['first-row']}>
                            <div className={styles['before-part']}>
                                <div className={styles['select-box-container']}>
                                    <div className={styles['text']}>Categories</div>
                                    <CustomSelectBox
                                        id='categories-select-box-120809ss24'
                                        selectedElement={selectedDecisionPoolCategory}
                                        elements={decisionPoolCategories}
                                        onSelectedElementChange={onChangeSelctedCategoryClick}
                                    />
                                </div>
                                <button className={styles['add-category-button']}
                                    onClick={onCreateCategoryPopupClick}
                                >
                                    <PlusIcon/>
                                </button>
                            </div>
                            <div className={styles['after-part']}>
                                <div className={styles['select-box-container']}>
                                    <div className={styles['text']}>{`Select Unit (${1})`}</div>
                                    <CustomSelectBox
                                        id='units-select-box-12083309'
                                        selectedElement={''}
                                        elements={[]}
                                        onSelectedElementChange={(e: string) => {console.log(e)}}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className={styles['second-row']}>
                            <div className={styles['before-part']}>
                                <div className={styles['total-elements-counter']}>
                                    <div className={styles['text']}>Total items:</div>
                                    <div className={styles['count']}>{10}</div>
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
                                            <div className={styles['text']}>Is in category<div className={styles['counter']}>{`(${elementTypeAmounts.selectedItemsAmount})`}</div></div>
                                        </button>
                                        <button className={`${styles['check-box-button']} ${isUnselectedElementsVisible ? ` ${styles['checked']}` : ''}`}
                                            onClick={() => {onIsUnselectedElementsVisibleChange()}}
                                        >
                                            <div className={styles['icon-container']}>
                                                <CheckIcon/>
                                            </div>
                                            <div className={styles['text']}>No in category<div className={styles['counter']}>{`(${elementTypeAmounts.unselectedItemsAmount})`}</div></div>
                                        </button>
                                    </div>
                                </div>
                                <MynrButton
                                    text='Export'
                                    buttonStyle='secondary'
                                    buttonColor='primary-color'
                                    onClick={onExportButtonClick}
                                    icon={<ExportIcon/>}
                                    iconPosition='after'
                                    buttonSize='XS'
                                />
                            </div>
                        </div>
                    </div>
                    <div className={styles['table-border-container']}>
                        <div className={styles['table-container']}>
                            {TableLoader}
                            <DataGrid
                                ref={dataGridRef}
                                id={'table-3489982'}
                                width={'100%'}
                                height={'100%'}
                                showBorders={false}
                                dataSource={filteringResultSectionData}
                            >
                                <Paging defaultPageSize={20}/>
                                <Pager showPageSizeSelector={true} allowedPageSizes={[20, 50, 100, 500]} showInfo={true}></Pager>
                                <FilterRow visible={true} />
                                <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
                                {TableColumns()}
                            </DataGrid>
                        </div>
                    </div>
                    <div className={styles['footer']}>
                        <MynrButton
                            buttonSize='medium'
                            text="Add"
                            buttonColor="primary-color"
                            buttonStyle="tertiary"
                            icon={<PlusIcon/>}
                            onClick={addElementsIntoDecisionPool}
                        />
                    </div>
                </div>
                {/* {CreateCategoryPopupComponent} */}
                {isCreateCategoryPopupVisible ?
                    <CreateCategoryPopup
                        setIsCreateCategoryPopupVisible={setIsCreateCategoryPopupVisible}
                        decisionPoolCategories={decisionPoolCategories}
                        createNewDecisionPoolCategory={createNewDecisionPoolCategory}
                    />
                    :
                    <></>
                }
            </div>
        </div>
    );
};