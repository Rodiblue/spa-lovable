import React, { ReactNode } from 'react';
import styles from './productOverview.module.scss';
import { MynrButton } from '../../components/templates/mynrButton/mynrButton';
import ExportIcon from './../../assets/icons/export-20.svg?react';
import { DataGrid } from 'devextreme-react';
import { Column, ColumnChooser, ColumnChooserSearch, ColumnChooserSelection, DataGridRef, FilterRow, HeaderFilter, Pager, Paging, Position, Selection } from 'devextreme-react/cjs/data-grid';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/reducers';
import { EProductOverviewContentType, IProductOverviewState } from '../../redux/reducers/productOverview.reducer';
import CheckIcon from './../../assets/icons/Check-18.svg?react';
import { IDecisionPoolObject, IDecisionPoolState } from '../../redux/reducers/decisionPool.reducer';
import DownRightIcon from './../../assets/icons/DownRight.svg?react';
import UpRightIcon from './../../assets/icons/UpRight.svg?react';
import DecisionPoolIcon from './../../assets/sideMenu/BoxArrowDown-20.svg?react';
import TreeStructureIcon from './../../assets/icons/product-overview/tree-structure-icon.svg?react';
import { TableColumnsSelectBox } from '../../components/pages/productOverview/tableColumnsSelectBox/tableColumnsSelectBox';
import { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';
import { productOverviewActions } from '../../redux/actions';
import { ToolPanel } from '../../components/pages/productOverview/toolsPanel/toolsPanel';
import { entitySheetsActions } from '../../redux/actions/entitySheets.action';
import { FilteringSelectBox } from '../../components/pages/productOverview/filteringSelectBox/filteringSelectBox';
import {
    ProductRelationsNetwork,
} from '../../components/pages/productOverview/productRelationsNetwork/ProductRelationsNetwork';
import { _t } from '../../localization';
import { SearchField } from '../../components/pages/productOverview/searchField/searchField';
import { useCallback } from 'react';

interface IProductOverviewProps {}

type ProductOverviewRow = {
    _uuid?: string;
    [key: string]: unknown;
};

export const ProductOverviewPage: React.FC<IProductOverviewProps> = () => {
    const dataGridRef = React.useRef<DataGridRef<any, any>>(null);
    //REDUX
    const dispatch = useDispatch<ThunkDispatch<RootState, unknown, UnknownAction>>();
    // ProductOverview
    const isLoadingInProductOverview: boolean = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).isLoading);
    const productOverviewContentType: EProductOverviewContentType = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).contentType);
    /* const filteringProductOverviewData = useSelector(
      (state: RootState) =>
        ((state.productOverview as IProductOverviewState)
          .filteringProductOverviewData ?? []) as ProductOverviewRow[]
    );
     const allTableColumns: string[] = useSelector(
      (state: RootState) =>
        (state.productOverview as IProductOverviewState).allTableColumns
    );
    */
    const dataTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).dataTables);
    const updateProductOverviewContentType = (content_type: EProductOverviewContentType) => {
        dispatch(productOverviewActions.updateContentType(content_type));
    };
    const columnStateTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).columnStateTables);
    const contentType: EProductOverviewContentType = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).contentType);
    const trendReferenceColumnTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).trendReferenceColumnTables);
    const dropDownColumnTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).dropDownColumnTables);
    const selectedElements: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedElements);
    const updateSelectedElements = (selected_elements: {productOverview: any[]; productOverviewFamily: any[];}) => {
        dispatch(productOverviewActions.updateSelectedElements(selected_elements));
    };
    /* const updateProductOverviewContentType = (content_type: EProductOverviewContentType) => {
        dispatch(productOverviewActions.updateContentType(content_type)); */
    // DecisionPool
    const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).decisionPoolDataMap);
    // Entity Sheets
    const updateIsEntitySheetsPopupVisible = (is_popup_visible: boolean) => {
        dispatch(entitySheetsActions.updateIsPopupVisible(is_popup_visible));
    };
    // STATE
    const [trendColumns, setTrendColumns] = React.useState<Map<string, string>>(new Map());
    const [dropDownColumns, setDropDownColumns] = React.useState<Set<string>>(new Set());
    // Product Relations (from HEAD)
    const [isProductRelationsPopupVisible, setIsProductRelationsPopupVisible] = React.useState<boolean>(false);
    const [selectedProductIds, setSelectedProductIds] = React.useState<{
        productOverview: Set<string>;
        productOverviewFamily: Set<string>;
    }>({
        productOverview: new Set(),
        productOverviewFamily: new Set()
    });

    const getProductId = React.useCallback((item: ProductOverviewRow): string => {
        if (!item || typeof item !== "object") {
            return "";
        }
        const candidate =
            item.product_id ??
            item.productId ??
            item.object_id ??
            item.objectId ??
            item.id ??
            item._uuid;
        if (candidate === undefined || candidate === null) {
            return "";
        }
        return String(candidate);
    }, []);


    // METHODS

    const onExportButtonClick = () => {
        productOverviewActions.exportDataToCsvFile()

        /* if (
          !isLoadingInProductOverview &&
          filteringProductOverviewData.length !== 0
        ) {
          const headerRow: string[] = [];
          const firstRow = filteringProductOverviewData[0];
          if (firstRow) {
            Object.keys(firstRow).forEach((key, index) => {
              if (index !== 6) {
                headerRow.push(key);
              }
            });
          }
          const exportRows: string[] = [headerRow.join(",")];
          filteringProductOverviewData.forEach((row) => {
            const serializedRow = Object.values(row).reduce<string[]>(
              (accumulator, value, index) => {
                if (index !== 6) {
                  const cellValue =
                    value === null || value === undefined ? "" : String(value);
                  accumulator.push(cellValue);
                }
                return accumulator;
              },
              []
            );
            exportRows.push(serializedRow.join(","));
          });
          const exportData = exportRows.join("\n");
          const CSVFile = new Blob([exportData], { type: "text/csv" });
          const tempLink = document.createElement("a");
          tempLink.download = "Decision_Pool_Data.csv";
          const url = window.URL.createObjectURL(CSVFile);
          tempLink.href = url;
          tempLink.style.display = "none";
          document.body.appendChild(tempLink);
          tempLink.click();
          document.body.removeChild(tempLink);
        }
      }; */
    };

    const onEntitySheetsClick = () => {
        updateIsEntitySheetsPopupVisible(true);
    };

    const onTabButtonClick = (content_type: EProductOverviewContentType) => {
        updateProductOverviewContentType(content_type);
    };

    const onSelectionChanged = (e: any) => {
        const newSelectedEleemnts: {productOverview: any[]; productOverviewFamily: any[];} = {...selectedElements};
        newSelectedEleemnts[contentType] = e.selectedRowsData;
        updateSelectedElements(newSelectedEleemnts);
    };

    // Product Relations methods (from HEAD)
    const onProductRelationsButtonClick = () => {
        setIsProductRelationsPopupVisible(true);
    };

    const onProductRelationsPopupClose = () => {
        setIsProductRelationsPopupVisible(false);
    };

    const toggleSelectAll = () => {
        // if (selectedProductIds.size === filteringProductOverviewData.length) {  
        const currentData = dataTables[contentType];
        if (selectedProductIds[contentType].size === currentData.length) {
            setSelectedProductIds(prev => ({
                ...prev,
                [contentType]: new Set()
            }));
        } else {
            const allIds = new Set<string>();
            // filteringProductOverviewData.forEach((item) => {      
            currentData.forEach((item: ProductOverviewRow) => {
                if (typeof item._uuid === "string") {
                    allIds.add(item._uuid);
                }
            });
            setSelectedProductIds(prev => ({
                ...prev,
                [contentType]: allIds
            }));
        }
    };

    const toggleProductSelection = (uuid: string) => {
        setSelectedProductIds((prev) => {
            const newSet = new Set(prev[contentType]);
            if (newSet.has(uuid)) {
                newSet.delete(uuid);
            } else {
                newSet.add(uuid);
            }
            return {
                ...prev,
                [contentType]: newSet
            };
        });
    };

    const selectedHeaderCellRender = () => {
        const currentData = dataTables[contentType];
        const allSelected =
            // selectedProductIds.size === filteringProductOverviewData.length &&
            // filteringProductOverviewData.length > 0;        
            selectedProductIds[contentType].size === currentData.length &&
            currentData.length > 0;

        return (
            <div
                className={`${styles["selected-check-box"]} ${allSelected ? styles["checked"] : ""
                    }`}
                onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    toggleSelectAll();
                }}
                style={{ cursor: "pointer" }}
            >
                <div className={styles["icon-container"]}>
                    <CheckIcon />
                </div>
            </div>
        );
    };

    const selectedCellRender = (element: any) => {
        const uuid = element.data?._uuid;
        const isSelected = uuid && selectedProductIds[contentType].has(uuid);

        return (
            <div
                className={`${styles["selected-check-box"]} ${isSelected ? styles["checked"] : ""
                    }`}
                onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    e.preventDefault();
                    if (uuid) {
                        toggleProductSelection(uuid);
                    }
                }}
                style={{ cursor: "pointer" }}
            >
                <div className={styles["icon-container"]}>
                    <CheckIcon />
                </div>
            </div>
        );
    };
/* slows down the selection process
    const onRowPrepared = (e: any) => {
        if (e.rowType === "data") {
            const uuid = e.data?._uuid;
            if (uuid && selectedProductIds[contentType].has(uuid)) {
                e.rowElement.classList.add("dx-selection");
                e.rowElement.style.backgroundColor = "rgba(51, 122, 183, 0.1)";
            }
        }
    }; */

    const onRowClick = (e: any) => {
        if (e.rowType === "data") {
            const uuid = e.data?._uuid;
            if (uuid) {
                toggleProductSelection(uuid);
            }
        }
    };

    // const headerCellRender = (e: any, item: any): ReactNode => {
    //     return (
    //         <div className={styles['header-data']}>
    //             <div className={styles['header-text']}>{e.column.name}</div>
    //             {item.state === 1 ? <FunnelIcon/> : <></>}
    //         </div>
    //     );
    // };


    /*
    const idCellRender = (value: any) => {
    return (
      <div className={styles["id-cell-content"]}>
        {decisionPoolDataMap.has(value.data.object_id) && (
          <div className={styles["decision-pool-icon-container"]}>
            <DecisionPoolIcon />
          </div>
        )}
        <div className={styles["id-cell-text"]}>{value.value}</div>
      </div>
    );
  };
    */

    const productIdCellRender = (value: any) => {
        return (
            <div className={styles['id-cell-content']}>
                {decisionPoolDataMap.has(value.data.product_id) &&
                    <div className={styles['decision-pool-icon-container']}>
                        <DecisionPoolIcon/>
                    </div>
                }
                <div className={styles['id-cell-text']}
                    onClick={() => {console.log('1-1'); console.log(value.value); dispatch(entitySheetsActions.updateNewEntitySheetsDataStepOne(value.value))}}
                >{value.value}</div>
            </div>
        );
    };

    const productFamilyIdCellRender = (value: any) => {
        return (
            <div className={styles['id-cell-content']}>
                {decisionPoolDataMap.has(value.data.product_family_id) &&
                    <div className={styles['decision-pool-icon-container']}>
                        <DecisionPoolIcon/>
                    </div>
                }
                <div className={styles['id-cell-text']}
                    onClick={() => {console.log('2-2'); dispatch(entitySheetsActions.updateNewEntitySheetsDataStepOne(value.value))}}
                >{value.value}</div>
            </div>
        );
    };

    const cellRender = (e: any): ReactNode => {
        // console.log(e)
        return (
            <div className={styles['header-data']}>
                <div className={styles['header-text']}>{e.value}</div>
            </div>
        );
    };

    const dropDownCellRender = (e: any): ReactNode => {
        // console.log(e)
        return (
            <button className={styles['drop-down-data-button']}>
                <div className={styles['drop-down-button-text']}>{e.value}</div>
                <div className={styles['drop-down-button-text']}>{e.value}</div>
            </button>
        );
    };

    const trendCellRender = (e: any): ReactNode => {
        // console.log(e)
        return (
            <div className={styles['trend-cell-data']}>
                <div className={styles['trend-icon-container']}>
                    {e.data[trendColumns.get(e.column.name)!] === 'down' ?
                        <DownRightIcon/>
                        :
                        <UpRightIcon/>
                    }
                </div>
                <div className={styles['cell-text']}>{e.value}</div>
            </div>
        );
    };

    const TableColumns = () => {
        const tableColumns: JSX.Element[] = [];
        // Add selection column (from HEAD)
        tableColumns.push(
            <Column
                key={0}
                caption={"Impact"}
                dataField={"selected"}
                alignment="left"
                headerCellRender={selectedHeaderCellRender}
                cellRender={selectedCellRender}
                width={"44.5px"}
                allowSorting={false}
            />
        );
        columnStateTables[contentType].forEach((item: any, index: number) => {
            if (item.state === 1) {
                if (trendColumns.has(item.column_name)) {
                    tableColumns.push(
                        <Column
                            key={index + 1}
                            allowSorting={true}
                            caption={item.column_name}
                            dataField={item.column_name}
                            alignment="left"
                            cellRender={trendCellRender}
                            // headerCellRender={(e: any) => headerCellRender(e, item)}
                            minWidth={120}
                            width={'auto'}
                        />
                    );
                }
                else if (item.column_name === 'product_id') {
                    tableColumns.push(
                        <Column
                            key={index + 1}
                            allowSorting={true}
                            caption={item.column_name}
                            dataField={item.column_name}
                            alignment="left"
                            cellRender={productIdCellRender}
                            // headerCellRender={(e: any) => headerCellRender(e, item)}
                            minWidth={120}
                            width={'auto'}
                        />
                    );
                }
                else if (item.column_name === 'product_family_id') {
                    tableColumns.push(
                        <Column
                            key={index + 1}
                            allowSorting={true}
                            caption={item.column_name}
                            dataField={item.column_name}
                            alignment="left"
                            cellRender={productFamilyIdCellRender}
                            // headerCellRender={(e: any) => headerCellRender(e, item)}
                            minWidth={120}
                            width={'auto'}
                        />
                    );
                }
                else if (dropDownColumns.has(item.column_name)) {
                    tableColumns.push(
                        <Column
                            key={index + 1}
                            allowSorting={true}
                            caption={item.column_name}
                            dataField={item.column_name}
                            alignment="left"
                            cellRender={dropDownCellRender}
                            // headerCellRender={(e: any) => headerCellRender(e, item)}
                            minWidth={120}
                            width={'auto'}
                        />
                    );
                }
                else {
                    tableColumns.push(
                        <Column
                            key={index + 1}
                            allowSorting={true}
                            caption={item.column_name}
                            dataField={item.column_name}
                            alignment="left"
                            cellRender={cellRender}
                            // headerCellRender={(e: any) => headerCellRender(e, item)}
                            minWidth={120}
                            width={'auto'}
                        />
                    );
                }
            }
        });
        // allTableColumns.forEach((tableColumnName: string, index: number) => {
        //     if (tableColumnName === 'status') {
        //         tableColumns.push(
        //             <Column
        //                 key={index + 1}
        //                 allowSorting={true}
        //                 caption={tableColumnName}
        //                 dataField={tableColumnName}
        //                 alignment="left"
        //                 // cellRender={statusCellRender}
        //                 minWidth={120}
        //                 width={'auto'}
        //             />
        //         );
        //     }
        //     else if (tableColumnName === 'object_id') {
        //         tableColumns.push(
        //             <Column
        //                 key={index + 1}
        //                 allowSorting={true}
        //                 caption={tableColumnName}
        //                 dataField={tableColumnName}
        //                 alignment="left"
        //                 cellRender={idCellRender}
        //                 minWidth={120}
        //                 width={'auto'}
        //             />
        //         );
        //     }
        //     else if (tableColumnName !== 'sdafk' && tableColumnName !== 'qoiwoi') {
        //         tableColumns.push(
        //             <Column
        //                 key={index + 1}
        //                 allowSorting={true}
        //                 caption={tableColumnName}
        //                 dataField={tableColumnName}
        //                 alignment="left"
        //                 // cellRender={textCellRender}
        //                 minWidth={120}
        //                 width={'auto'}
        //             />
        //         );
        //     }
        // });
        return tableColumns;
    };

    // const onCellClick = (e: any) => {
    //     console.log(e)
    //     if (e.rowType === 'header') {
    //         // console.log(dataInfo)
    //         if (e.columnIndex > 0) {
    //             setSelectedColumn(e.column.name);
    //         }
    //         var rect = e.cellElement.getBoundingClientRect();
    //         // console.log(rect);
    //         const filteringPopupComponent = document.getElementById('product-overview-filtering-popup-12-09058');
    //         const body = document.getElementsByTagName('body')[0];
    //         // console.log(body.clientWidth)
    //         filteringPopupComponent!.style.left = `${rect.left}px`;
    //         filteringPopupComponent!.style.top = `${rect.top + e.cellElement.offsetHeight + 6}px`;
    //         dataInfo.isFilteringPopupVisible = true;
    //         // console.log(filteringPopupComponent!)
    //         // console.log(filteringPopupComponent!.style.visibility)
    //         const testValue: string = filteringPopupComponent!.style.visibility;
    //         // console.log(testValue);
    //         if (testValue === 'hidden') {
    //             filteringPopupComponent!.style.visibility = 'visible';
    //         }
    //         // console.log(e.columnIndex === dataInfo.lastHeaderColumnIndex)
    //         if (testValue === 'visible' && e.columnIndex === dataInfo.lastHeaderColumnIndex) {
    //             // console.log('SSS')
    //             filteringPopupComponent!.style.visibility = 'hidden';
    //         }
    //         dataInfo.lastHeaderColumnIndex = e.columnIndex;
    //         console.log(e.columnIndex)
    //         //
    //         if (e.cellElement.offsetWidth + rect.left > body.clientWidth - 16) {
    //             filteringPopupComponent!.style.width = `${body.clientWidth - 16 - rect.left}px`;
    //         }
    //         else {
    //             filteringPopupComponent!.style.width = `${e.cellElement.offsetWidth}px`;
    //         }

    //         // const table = document.getElementsByClassName('dx-datagrid-content')[1];
    //         // console.log(table)
    //         // const filteringPopupComponent = document.getElementById('product-overview-filtering-popup-12-09058');
    //         // table.appendChild(filteringPopupComponent!);
    //     }
    // };

    const TableLoader = React.memo(() => {
        if (isLoadingInProductOverview) {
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

const handleRemoveProduct = useCallback((productId: string) => {
    const itemToRemove = selectedElements[contentType].find((item: any) => {
        const id = String(item?.productId ?? item?.product_id ?? item?.product_family_id ?? item?.id ?? item?._uuid ?? "");
        return id === productId;
    });

    const updated = {
        ...selectedElements,
        [contentType]: selectedElements[contentType].filter((item: any) => {
            const id = String(item?.productId ?? item?.product_id ?? item?.product_family_id ?? item?.id ?? item?._uuid ?? "");
            return id !== productId;
        })
    };
    updateSelectedElements(updated);

    if (itemToRemove?._uuid) {
        dataGridRef.current?.instance()?.deselectRows([itemToRemove._uuid]);
        setSelectedProductIds(prev => {
            const newSet = new Set(prev[contentType]);
            newSet.delete(itemToRemove._uuid);
            return { ...prev, [contentType]: newSet };
        });
    }
}, [selectedElements, contentType, updateSelectedElements, setSelectedProductIds]);

    // const clickFunc = () => {
    //     const filteringPopupComponent = document.getElementById('product-overview-filtering-popup-12-09058');
    //     // filteringPopupComponent!.style.visibility = 'hidden';
    //     console.log('click')
    //     if (dataInfo.isFilteringPopupVisible) {
    //         dataInfo.isFilteringPopupVisible = false;
    //     }
    //     else {
    //         filteringPopupComponent!.style.visibility = 'hidden'
    //     }
    // };

    // const scrollFunc = () => {
    //     console.log('SCROLL')
    //     const filteringPopupComponent = document.getElementById('product-overview-filtering-popup-12-09058');
    //     filteringPopupComponent!.style.visibility = 'hidden'
    // };



    React.useEffect(() => {
        const newDropDownColumns: Set<string> = new Set();
        dropDownColumnTables[contentType].forEach((item: any) => {
            newDropDownColumns.add(item.column_name);
        });
        setDropDownColumns(newDropDownColumns);
    }, [contentType, dropDownColumnTables]);

    React.useEffect(() => {
        const newTrendColumns: Map<string, string> = new Map();
        trendReferenceColumnTables[contentType].forEach((item: any) => {
            newTrendColumns.set(item.column_name, item.trend_reference);
        });
        setTrendColumns(newTrendColumns);
    }, [contentType, trendReferenceColumnTables]);

    React.useEffect(() => {
        // const scrollingComponent = document.getElementsByClassName('dx-scrollable-container')
        // console.log(scrollingComponent)
        // scrollingComponent[0].addEventListener('scroll', scrollFunc);

        // document.addEventListener('click', clickFunc);
        // document.addEventListener('scroll', scrollFunc);
        return () => {
            // document.removeEventListener('click', clickFunc);
            // scrollingComponent[0].removeEventListener('scroll', scrollFunc);
        };
    }, []);

    // Debug: Log selected products (from HEAD)
    React.useEffect(() => {
        Array.from(selectedProductIds[contentType]);
        const selectedIdsArray = Array.from(selectedProductIds[contentType]);
        if (selectedIdsArray.length === 0) {
            console.log("Selected product IDs:", []);
            return;
        }
        const currentData = dataTables[contentType];
        const productIds = currentData
            .filter((item: any) => item?._uuid && selectedProductIds[contentType].has(item._uuid))
            .map((item: any) => getProductId(item))
            .filter((id: string) => id);
        console.log(`Selected ${contentType} IDs:`, productIds);
    }, [selectedProductIds, dataTables, contentType, getProductId]);

    return (
        <div className={styles['product-overview-page']}
            id={'product-overview-page-23010833'}
        >
            <div className={styles['content-row']}>
                <div className={styles['before-part']}>
                    <div className={styles['content']}>
                        <button className={`${styles['tab-button']}${productOverviewContentType === EProductOverviewContentType.PRODUCT_OVERVIEW_FAMILY ? ` ${styles['selected']}` : ''}`}
                            onClick={() => onTabButtonClick(EProductOverviewContentType.PRODUCT_OVERVIEW_FAMILY)}
                        >Families</button>
                        <button className={`${styles['tab-button']}${productOverviewContentType === EProductOverviewContentType.PRODUCT_OVERVIEW ? ` ${styles['selected']}` : ''}`}
                            onClick={() => onTabButtonClick(EProductOverviewContentType.PRODUCT_OVERVIEW)}
                        >Products</button>
                    </div>
                </div>
                <div className={styles['after-part']}>
                    <MynrButton
                        text='Export'
                        buttonStyle='secondary'
                        buttonColor='primary-color'
                        onClick={onExportButtonClick}
                        iconPainting='fill-icon'
                        icon={<ExportIcon/>}
                        buttonSize='small'
                    />
                    <TableColumnsSelectBox/>
                </div>
            </div>
            <div className={styles['tools-row']}>
                <div className={styles['before-part']}>
                    <FilteringSelectBox />
                    <SearchField/>
                </div>
                <div className={styles['after-part']}>
                </div>
            </div>
            <div className={styles['table-border-container']}>
                <div className={styles['table-container']}>
                    {/* <FilteringPopup
                        selectedColumn={selectedColumn}
                    /> */}
                    {<TableLoader/>}
                    <DataGrid
                        ref={dataGridRef}
                        keyExpr="_uuid" // not sure about this one
                        id={'product-overview-table-34100982'}
                        height={'100%'}
                        showBorders={false}
                        dataSource={dataTables[productOverviewContentType]}
                        // dataSource={filteringProductOverviewData}
                        columnAutoWidth={true}
                        onSelectionChanged={onSelectionChanged}
                        // onRowPrepared={onRowPrepared}
                        onRowClick={onRowClick}
                    >
                        <FilterRow visible={true} />
                        <HeaderFilter visible={true} />
                        <ColumnChooser
                            height='340px'
                            enabled={true}
                            mode={'select'}
                        >
                            <Position
                                my="right top"
                                at="right bottom"
                                of=".dx-datagrid-column-chooser-button"
                            />
                            <ColumnChooserSearch
                                enabled={true}
                                editorOptions={{ placeholder: 'Search column' }}
                            />
                            <ColumnChooserSelection
                                allowSelectAll={true}
                                selectByClick={true}
                                recursive={true}
                            />
                        </ColumnChooser>
                        <Paging defaultPageSize={50}/>
                        <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[20, 50, 100, 500]} showInfo={true}></Pager>
                        <Selection mode="multiple" selectAllMode="allPages" showCheckBoxesMode='always'/>
                        {TableColumns()}
                    </DataGrid>
                </div>
            </div>
            {selectedElements[contentType].length > 0 && (
                <ToolPanel onSeeRelationsClick={onProductRelationsButtonClick} />
            )}
            <ProductRelationsNetwork
                visible={isProductRelationsPopupVisible}
                onClose={onProductRelationsPopupClose}
                selectedProducts={selectedElements[contentType]}
                onRemoveProduct={handleRemoveProduct}
            />
        </div>
    );
};
