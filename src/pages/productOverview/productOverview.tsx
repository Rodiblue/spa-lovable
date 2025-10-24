import React, { Dispatch } from 'react';
import styles from './productOverview.module.scss';
import { MynrButton } from '../../components/templates/mynrButton/mynrButton';
import ExportIcon from './../../assets/icons/export-20.svg?react';
import { DataGrid } from 'devextreme-react';
import { Column, DataGridRef, Pager, Paging, Selection } from 'devextreme-react/cjs/data-grid';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/reducers';
import { EProductOverviewContentType, IProductOverviewManagerFunctions, IProductOverviewState } from '../../redux/reducers/productOverview.reducer';
import { FilteringSelectBox } from '../../components/pages/productOverview/filteringSelectBox/filteringSelectBox';
import CheckIcon from './../../assets/icons/Check-18.svg?react';
import { IDecisionPoolObject, IDecisionPoolState } from '../../redux/reducers/decisionPool.reducer';
import DecisionPoolIcon from './../../assets/sideMenu/BoxArrowDown-20.svg?react';
import { TableColumnsSelectBox } from '../../components/pages/productOverview/tableColumnsSelectBox/tableColumnsSelectBox';
import { UnknownAction } from '@reduxjs/toolkit';
import { productOverviewActions } from '../../redux/actions';
import { SearchField } from '../../components/pages/productOverview/searchField/searchField';

interface IProductOverviewProps {};

export const ProductOverviewPage: React.FC<IProductOverviewProps> = () => {
    const dataGridRef: React.Ref<DataGridRef<any, any>> = React.createRef();
    //REDUX
    const dispatch: Dispatch<UnknownAction> = useDispatch();
    // ProductOverview
    const isLoadingInProductOverview: boolean = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).isLoading);
    const productOverviewContentType: EProductOverviewContentType = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).contentType);
    const dataTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).dataTables);
    const productOverviewManagerFunctions: IProductOverviewManagerFunctions = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).productOverviewManagerFunctions);
    const updateProductOverviewContentType = (content_type: EProductOverviewContentType) => {
        dispatch(productOverviewActions.updateContentType(content_type));
    };
    // DecisionPool
    const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).decisionPoolDataMap);
    // STATE

    // METHODS
    
    const onExportButtonClick = () => {
        productOverviewManagerFunctions.exportDataToCsvFile();
    };

    const onTabButtonClick = (content_type: EProductOverviewContentType) => {
        updateProductOverviewContentType(content_type);
    };

    const selectedHeaderCellRender = () => {
        return (
            <div className={styles['selected-check-box']}>
                <div className={styles['icon-container']}>
                    <CheckIcon/>
                </div>
            </div>
        );
    };

    const selectedCellRender = () => {
        return (
            <div className={styles['selected-check-box']}>
                <div className={styles['icon-container']}>
                    <CheckIcon/>
                </div>
            </div>
        );
    };

    const idCellRender = (value: any) => {
        return (
            <div className={styles['id-cell-content']}>
                {decisionPoolDataMap.has(value.data.object_id) &&
                    <div className={styles['decision-pool-icon-container']}>
                        <DecisionPoolIcon/>
                    </div>
                }
                <div className={styles['id-cell-text']}>{value.value}</div>
            </div>
        );
    };

    // const TableColumns = () => {
    //     const tableColumns: JSX.Element[] = [];
    //     tableColumns.push(
    //         <Column
    //             key={0}
    //             // allowSorting={false}
    //             caption={'Impact'}
    //             dataField={'selected'}
    //             alignment="left"
    //             headerCellRender={selectedHeaderCellRender}
    //             cellRender={selectedCellRender}
    //             width={'44.5px'}
    //         />
    //     );
    //     allTableColumns.forEach((tableColumnName: string, index: number) => {
    //         if (tableColumnName === 'status') {
    //             tableColumns.push(
    //                 <Column
    //                     key={index + 1}
    //                     allowSorting={true}
    //                     caption={tableColumnName}
    //                     dataField={tableColumnName}
    //                     alignment="left"
    //                     // cellRender={statusCellRender}
    //                     minWidth={120}
    //                     width={'auto'}
    //                 />
    //             );
    //         }
    //         else if (tableColumnName === 'object_id') {
    //             tableColumns.push(
    //                 <Column
    //                     key={index + 1}
    //                     allowSorting={true}
    //                     caption={tableColumnName}
    //                     dataField={tableColumnName}
    //                     alignment="left"
    //                     cellRender={idCellRender}
    //                     minWidth={120}
    //                     width={'auto'}
    //                 />
    //             );
    //         }
    //         else if (tableColumnName !== 'sdafk' && tableColumnName !== 'qoiwoi') {
    //             tableColumns.push(
    //                 <Column
    //                     key={index + 1}
    //                     allowSorting={true}
    //                     caption={tableColumnName}
    //                     dataField={tableColumnName}
    //                     alignment="left"
    //                     // cellRender={textCellRender}
    //                     minWidth={120}
    //                     width={'auto'}
    //                 />
    //             );
    //         }
    //     });
    //     return tableColumns;
    // };

    const TableLoader = React.useMemo(() => {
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
    }, [isLoadingInProductOverview]);

    const resizeFunc = () => {
        const sideMenuComponent = document.getElementById('side-menu-1040391');
        const productOverviewPageComponent = document.getElementById('product-overview-page-23010833');
        if (sideMenuComponent !== null && productOverviewPageComponent !== null) {
            productOverviewPageComponent!.style.width = `calc(100vw - ${sideMenuComponent!.offsetWidth}px)`;   
        }
    };

    React.useEffect(() => {
        resizeFunc();
        window.addEventListener('resize', resizeFunc);
        return () => {
            window.removeEventListener('resize', resizeFunc);
        };
    }, []);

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
                    <SearchField/>
                </div>
            </div>
            <div className={styles['table-border-container']}>
                <div className={styles['table-container']}>
                    {TableLoader}
                    <DataGrid
                        ref={dataGridRef}
                        id={'product-overview-table-34100982'}
                        height={'100%'}
                        showBorders={false}
                        dataSource={dataTables[productOverviewContentType]}
                        columnAutoWidth={true}
                    >
                        <Paging defaultPageSize={50}/>
                        <Pager visible={true} showPageSizeSelector={true} allowedPageSizes={[20, 50, 100, 500]} showInfo={true}></Pager>
                        <Selection mode="multiple" selectAllMode="page" showCheckBoxesMode='none'/>
                        {/* {TableColumns()} */}
                    </DataGrid>
                </div>
            </div>
        </div>
    );
};