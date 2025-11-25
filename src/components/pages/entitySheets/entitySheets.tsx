import React from 'react';
import styles from './entitySheets.module.scss';
import { DataGrid, Popup } from 'devextreme-react';
import { RootState } from '../../../redux/reducers';
import { useDispatch, useSelector } from 'react-redux';
import { IEntitySheetsState, TEntitySheetsCategoryData } from '../../../redux/reducers/entitySheets.reducer';
import { Dispatch } from '@reduxjs/toolkit';
import { entitySheetsActions } from '../../../redux/actions/entitySheets.action';
import CubeIcon from './../../../assets/icons/Cube.svg?react';
import CloseIcon from './../../../assets/sideMenu/remove-16.svg?react';
import { IWorkspace } from '../../../models';
import ArrowDownIcon from './../../../assets/icons/arrow-down.svg?react';
import { IDecisionPoolObject, IDecisionPoolState } from '../../../redux/reducers/decisionPool.reducer';
import DecisionPoolIcon from './../../../assets/sideMenu/BoxArrowDown-20.svg?react';
import { Column, FilterRow, GroupItem, Pager, Paging, Summary } from 'devextreme-react/cjs/data-grid';
import { MynrButton } from '../../templates/mynrButton/mynrButton';
import ExportIcon from './../../../assets/icons/export-20.svg?react';
import { DropDown } from './components/dropDown/dropDown';
import { FunctionAnswer } from '../../../redux/reducers/csFunction.reducer';
import CheckMark from './../../../assets/icons/CheckMark.svg?react';

interface IEntitySheetsProps {};

const MonthsText: string[] = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
]

const StatusColors: Map<string, {backgroundColor: string; textColor: string;}> = new Map(
    [
        ['activ', {backgroundColor: 'var(--Primary-100)', textColor: 'var(--Primary-700)'}],
        ['obsolet', {backgroundColor: 'var(--Primary-100)', textColor: 'var(--Primary-700)'}]
    ]
);
const LifeCyclePhaseColors: Map<string, {backgroundColor: string; textColor: string;}> = new Map(
    [
        ['Auslauf', {backgroundColor: 'var(--Accent-light)', textColor: 'var(--Accent-100)'}],
        ['Wachstum', {backgroundColor: 'var(--Accent-light)', textColor: 'var(--Accent-100)'}],
    ]
);

export const EntitySheets: React.FC<IEntitySheetsProps> = () => {
    // REDUX
    const dispatch = useDispatch<Dispatch<any>>();
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    // const csWsFunctions: ICsFunction[] = useSelector((state: RootState) => state.csFunctions.csWsFunctions);
    // const userId: String = useSelector((state: RootState) => state.authentication.user.id);
    const lastFunctionCall: {functionId: string; answer: FunctionAnswer;} = useSelector((state: RootState) => state.csFunctions.lastFunctionCall);
    // EntitySheets
    const isEntitySheetsLoading: boolean = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).isLoading);
    const basicInformationTable: any[] = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).basicInformationTable);
    const isEntitySheetsPopupVisible: boolean = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).isPopupVisible);
    const elementId: string = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).elementId);
    const categoriesData: TEntitySheetsCategoryData = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).categoriesData);
    const selectedCategory: string = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).selectedCategory);
    const selectedTable: string = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).selectedTable);
    const selectedDropDown: string = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).selectedDropDown);
    const dataTable: any[] = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).dataTable);
    const valualTable: any[] = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).visualTable);
    const invisibleColumns: Set<string> = useSelector((state: RootState) => (state.entitySheets as IEntitySheetsState).invisibleColumns);
    // ProductOverview
    // const productOverviewContentTupe: EProductOverviewContentType = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).contentType);
    // DecisionPool
    const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).decisionPoolDataMap);
    // STATE
    const [isBasicInfoSectionOpened, setIsBasicInfoSectionOpened] = React.useState<boolean>(true);
    const [supportingData] = React.useState<{dateValue: string}>({dateValue: ''});
    
    const dropDownElements = React.useMemo(() => {
        let elements: string[] = [];
        if (categoriesData.get(selectedCategory) !== undefined) {
            if (categoriesData.get(selectedCategory)!.get(selectedTable) !== undefined) {
                elements = Array.from(categoriesData.get(selectedCategory)!.get(selectedTable)!.dropDownElementsData.keys());
            }
        }
        return elements;
    }, [categoriesData, selectedCategory, selectedTable, selectedDropDown]); 
    
    const onClose = () => {
        dispatch(entitySheetsActions.updateIsPopupVisible(false));
    };

    const changebasicInfoSectionVisibility = () => {
        setIsBasicInfoSectionOpened(value => !value);
    };

    const onCategoryButtonClick = (seletced_category: string) => {
        dispatch(entitySheetsActions.updateDataAfterCategoryChanging(seletced_category));
    };

    const onDropDownButtonClick = (element: string) => {
        dispatch(entitySheetsActions.updateDataAfterDropDownChanging(element));
    };

    const onTableButtonClick = (selected_table: string) => {
        dispatch(entitySheetsActions.updateDataAfterTableChanging(selected_table))
    };

    const onDownloadButtonClick = () => {
        dispatch(entitySheetsActions.exportDataToCsvFile());
    };

    const CategoriesElementsComponent = React.memo(() => {
        const categoriesElements: JSX.Element[] = [];
        Array.from(categoriesData.keys()).forEach((categoryName: string, index: number) => {
            categoriesElements.push(
                <button className={selectedCategory !== categoryName ? styles['category-element'] : `${styles['category-element']} ${styles['selected-element']}`}
                    key={index}
                    onClick={() => {onCategoryButtonClick(categoryName)}}
                >{categoryName}</button>
            );
        });
        return (categoriesElements);
    });

    const BasicInformationElementsComponent = React.memo(() => {
        const basicInformationElements: JSX.Element[] = [];
        let isInDecisionPool: boolean = false;
        basicInformationTable.forEach((item: any, index: number) => {
            if (index > 0 && item.column_name) {
                const title: string = item.column_name.split('_').join(' ');
                const value: any = item.value === null ? '-' : item.value;
                switch (item.column_name) {
                    case 'product_id':
                        isInDecisionPool = decisionPoolDataMap.has(item.value);
                        basicInformationElements.push(
                            <div className={styles['default-element-container']}
                                key={index + 1}
                            >
                                <div className={styles['title']}>{title}</div>
                                <div className={`${styles['value']} ${styles['id-value']}`}>{value}</div>
                            </div>
                        );
                        break;
                    case 'status':
                        basicInformationElements.push(
                            <div className={styles['default-element-container']}
                                key={index + 1}
                            >
                                <div className={styles['title']}>{title}</div>
                                <div className={styles['status-container']}
                                    style={{backgroundColor: StatusColors.get(value)?.backgroundColor}}
                                >
                                    {/* <path d="M0 0 L0 0 L0 0 Z"

                                    /> */}
                                    <CheckMark
                                        style={{}}
                                    />
                                    <div className={styles['text']}
                                        style={{color: StatusColors.get(value)?.textColor}}
                                    >{value}</div>
                                </div>
                            </div>
                        );
                        break;
                    case 'lifecycle_phase':
                        basicInformationElements.push(
                            <div className={styles['default-element-container']}
                                key={index + 1}
                            >
                                <div className={styles['title']}>{title}</div>
                                <div className={styles['status-container']}
                                    style={{backgroundColor: LifeCyclePhaseColors.get(value)?.backgroundColor}}
                                >
                                    <div className={styles['text']}
                                        style={{color: LifeCyclePhaseColors.get(value)?.textColor}}
                                    >{value}</div>
                                </div>
                            </div>
                        );
                        break;
                    default:
                        basicInformationElements.push(
                            <div className={styles['default-element-container']}
                                key={index + 1}
                            >
                                <div className={styles['title']}>{title}</div>
                                <div className={styles['value']}>{value}</div>
                            </div>
                        );
                }
            }
        });

        if (isInDecisionPool) {
            basicInformationElements.unshift(
                <div className={styles['decision-pool-element']}
                    key={0}
                >
                    <DecisionPoolIcon/>
                    <div className={styles['text']}>In Decision Pool</div>
                </div>
            );
        }
        return (basicInformationElements);
    });
    const ToolsSectionComponent = React.memo(() => {
        if (valualTable.length === 0) {
            const tableElements: JSX.Element[] = [];
            if (categoriesData.get(selectedCategory) !== undefined) {
                if (categoriesData.get(selectedCategory)!.get(selectedTable) !== undefined) {
                    Array.from(categoriesData.get(selectedCategory)!.keys()).forEach((tableName: string, index: number) => {
                        tableElements.push(
                            <button className={tableName === selectedTable ? `${styles['table-button']} ${styles['selected']}` : styles['table-button']}
                                key={index}
                                onClick={() => {onTableButtonClick(tableName)}}
                            >{tableName}</button>
                        )
                    });
                }
            }
            return (
                <div className={styles['tables-tabs']}>
                    <div className={styles['before-part']}>
                        {tableElements}
                    </div>
                    <div className={styles['after-part']}>
                        {dropDownElements.length !== 0 && dropDownElements[0] !== '' ?
                            <DropDown
                                id={'drop-down-1230109'}
                                selectedElement={selectedDropDown}
                                elements={dropDownElements}
                                onSelectedElementChange={onDropDownButtonClick}
                            /> : <></>
                        }
                        <MynrButton
                            text='Download'
                            buttonStyle='secondary'
                            buttonColor='primary-color'
                            onClick={onDownloadButtonClick}
                            iconPainting='fill-icon'
                            icon={<ExportIcon/>}
                            buttonSize='XS'
                        />
                    </div>
                </div>
            );
        }
        else {
            const infoElements: JSX.Element[] = [];
            valualTable.forEach((item: any, index: number) => {
                infoElements.push(
                    <div className={styles['info-element-container']}
                        key={index}
                    >
                        <div className={styles['title']}>{item.label}</div>
                        <div className={styles['value']}>{item.value}</div>
                    </div>
                );
            });
            return (
                <>
                    <div className={styles['first-row']}>
                        <div className={styles['before-part']}>
                            <div className={styles['title']}>Open Opportunities</div>
                        </div>
                        <div className={styles['after-part']}>
                            <MynrButton
                                text='Download'
                                buttonStyle='secondary'
                                buttonColor='primary-color'
                                onClick={onDownloadButtonClick}
                                iconPainting='fill-icon'
                                icon={<ExportIcon/>}
                                buttonSize='XS'
                            />
                        </div>
                    </div>
                    <div className={styles['second-row']}>
                        {infoElements}
                    </div>
                </>
            );
        }
    });

    const TableLoader = React.memo(() => {
        if (isEntitySheetsLoading) {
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
    });
    
    const periodCellRender = (e: any) => {
        const date: Date = new Date(e.value);
        if (e.data.row_type === 'detail') {
            if (e.data.position === 1 || dataTable[e.data.position - 2].period !== e.text) {
                return <div className={styles['period-cell']}>{MonthsText[date.getMonth()] + ' ' + date.getFullYear()}</div>;
            }
            else {
                return <div className={styles['period-empty-cell']}></div>;
            }
        }
        else {
            return <div className={styles['period-subtotal-cell']}>Subtotal</div>;
        }
    };

    const defaultCellRender = (e: any) => {
        if (e.data.row_type === undefined || e.data.row_type === 'detail') {
            return <div className={styles['default-cell']}>{e.value}</div>;
        }
        else {
            return <div className={styles['default-subtotal-cell']}>{e.text === '' ? '' : Number(e.text).toFixed(2)}</div>;
        }
    };

    const TableColumnsComponent = () => {
        const tableColumns: JSX.Element[] = [];
        if (dataTable.length !== 0) {
            const isNeedColumnSorting: boolean = Object.keys(dataTable[0]).find((item: string) => item === 'period') !== undefined;
            if (isNeedColumnSorting) {
                tableColumns.push(
                    <Column
                        key={tableColumns.length}
                        allowSorting={true}
                        caption={'period'}
                        dataField={'period'}
                        alignment="left"
                        minWidth={120}
                        width={'auto'}
                        cellRender={periodCellRender}
                    />
                );
            }
            Object.keys(dataTable[0]).forEach((columnName: string, ) => {
                if (!invisibleColumns.has(columnName) && columnName !== 'period') {
                    tableColumns.push(
                        <Column
                            key={tableColumns.length}
                            allowSorting={isNeedColumnSorting ? false : true}
                            caption={columnName}
                            dataField={columnName}
                            alignment="left"
                            minWidth={120}
                            width={'auto'}
                            cellRender={defaultCellRender}
                        />
                    );
                }
            });
        }
        return tableColumns;
    };

    React.useEffect(() => {
        dispatch(entitySheetsActions.updateNewEntitySheetsDataStepTwo(lastFunctionCall.functionId, lastFunctionCall.answer));
    }, [lastFunctionCall]);

    React.useEffect(() => {
        dispatch(entitySheetsActions.updateEntitySheetsData());
    }, [selectedWorkspace]);

    React.useEffect(() => {
        supportingData.dateValue = '';
    }, [elementId]);

    return (
        <Popup
            visible={isEntitySheetsPopupVisible}
            onHiding={onClose}
            dragEnabled={false}
            showTitle={false}
            width={'calc(100% - 20px)'}
            height={'calc(100% - 20px)'}
            showCloseButton={true}
        >
            <div className={styles['entity-sheets-content']}>
                <div className={styles['header']}>
                    <div className={styles['before-part']}>
                        <div className={styles['icon-container']}>
                            <CubeIcon/>
                        </div>
                        <div className={styles['text-container']}>
                            <div className={styles['title']}>Product details</div>
                            <div className={styles['description']}>Comprehensive product information and analytics for item<div className={styles['element-id-text']}>{elementId}</div></div>
                        </div>
                    </div>
                    <div className={styles['after-part']}>
                        <button className={styles['close-button']}
                            onClick={onClose}
                        >
                            <CloseIcon/>
                        </button>
                    </div>
                </div>
                <div className={styles['body']}>
                    <div className={styles['categories-section']}>
                        <div className={styles['title']}>Categories</div>
                        <div className={styles['categories-container']}>
                            {
                                isEntitySheetsLoading && selectedCategory === ''  ?
                                    <div className={styles['loading-text']}>Loading...</div>
                                :
                                selectedCategory === '' ?
                                <div>No Data</div>
                                :
                                <CategoriesElementsComponent/>
                            }
                        </div>
                    </div>
                    <div className={styles['table-section']}>
                        <div className={styles['wrap-container']}>
                            <div className={styles['tools-section-container']}>
                                <ToolsSectionComponent/>
                            </div>
                            <div className={styles['table-border-container']}>
                                <div className={styles['table-container']}>
                                    {<TableLoader/>}
                                    <DataGrid
                                        // ref={dataGridRef}
                                        id={'entity-sheets-table-34100982'}
                                        height={'100%'}
                                        width={'100%'}
                                        showBorders={false}
                                        dataSource={dataTable}
                                        columnAutoWidth={true}
                                    >
                                        <FilterRow visible={true} />
                                        <Paging defaultPageSize={50}/>
                                        <Pager visible={'auto'} showPageSizeSelector={true} allowedPageSizes={[50, 100, 500]} showInfo={true}></Pager>
                                        {TableColumnsComponent()}
                                    </DataGrid>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={isBasicInfoSectionOpened ? styles['entity-info-section'] : `${styles['entity-info-section']} ${styles['is-closed']}`}>
                        <div className={styles['info-section-content']}>
                            <button className={styles['close-info-section-button']}
                                onClick={changebasicInfoSectionVisibility}
                            >
                                <ArrowDownIcon/>
                            </button>
                            <div className={styles['data-section']}>
                                <div className={styles['entity-info-section-title']}>Basic Information</div>
                                <div className={styles['elements-container']}>
                                    {
                                        isEntitySheetsLoading && selectedCategory === '' ?
                                            <div className={styles['loading-text']}>Loading...</div>
                                        :
                                        selectedCategory === '' ?
                                        <div>No Data</div>
                                        :
                                        <BasicInformationElementsComponent/>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Popup>
    );
};