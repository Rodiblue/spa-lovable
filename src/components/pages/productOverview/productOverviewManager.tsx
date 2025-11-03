import React from 'react';
import { ICsFunction, IWorkspace } from '../../../models';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/reducers';
import { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';
import { IProductOverviewState } from '../../../redux/reducers/productOverview.reducer';
import { productOverviewActions } from '../../../redux/actions';
// import { useDispatch, useSelector } from 'react-redux';
// import { RootState } from '../../../redux/reducers';
// import { EProductOverviewContentType, IProductOverviewManagerFunctions, IProductOverviewState } from '../../../redux/reducers/productOverview.reducer';
// import { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';
// import { productOverviewActions } from '../../../redux/actions';
// import { dataService } from '../../../services';
// import { IWorkspace } from '../../../models';

interface IProductOverviewManagerProps {};

export const ProductOverviewManager: React.FC<IProductOverviewManagerProps> = () => {
    // REDUX
    const dispatch = useDispatch<ThunkDispatch<RootState, unknown, UnknownAction>>();
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const csWsFunctions: ICsFunction[] = useSelector((state: RootState) => state.csFunctions.csWsFunctions);
    // Product Overview
    const isLoadingInProductOverview: boolean = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).isLoading);
    // const updateIsLoadingInProductOverview = (is_loading: boolean) => {
    //     dispatch(productOverviewActions.updateIsLoading(is_loading));
    // };
    // const contentType: EProductOverviewContentType = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).contentType);
    // const updateContentType = (content_type: EProductOverviewContentType) => {
    //     dispatch(productOverviewActions.updateContentType(content_type));
    // };
    // const dataTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).dataTables);
    // const updateDataTables = (data_tables: {productOverview: any[]; productOverviewFamily: any[];}) => {
    //     dispatch(productOverviewActions.updateDataTables(data_tables));
    // };
    // const filteringDataTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).filteringDataTables);
    // const updateFilteringDataTables = (filtering_data_tables: {productOverview: any[]; productOverviewFamily: any[];}) => {
    //     dispatch(productOverviewActions.updateFilteringDataTables(filtering_data_tables));
    // };
    // const totalResultTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).totalResultTables);
    // const updateTotalResultTables = (total_result_tables: {productOverview: any[]; productOverviewFamily: any[];}) => {
    //     dispatch(productOverviewActions.updateTotalResultTables(total_result_tables));
    // };
    // const columnStateTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).columnStateTables);
    // const updateColumnStateTables = (column_state_tables: {productOverview: any[]; productOverviewFamily: any[];}) => {
    //     dispatch(productOverviewActions.updateColumnStateTables(column_state_tables));
    // };
    // const trendReferenceColumnTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).trendReferenceColumnTables);
    // const updateTrendReferenceColumnTables = (trend_reference_column: {productOverview: any[]; productOverviewFamily: any[];}) => {
    //     dispatch(productOverviewActions.updateTrendReferenceColumnTables(trend_reference_column));
    // };
    // const dropDownColumnTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).dropDownColumnTables);
    // const updateDropDownColumnTables = (drop_down_column_tables: {productOverview: any[]; productOverviewFamily: any[];}) => {
    //     dispatch(productOverviewActions.updateDropDownColumnTables(drop_down_column_tables));
    // };
    // const filterSavingTables: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).filterSavingTables);
    // const updateFilterSavingTables = (filter_saving_tables: {productOverview: any[]; productOverviewFamily: any[];}) => {
    //     dispatch(productOverviewActions.updateFilterSavingTables(filter_saving_tables));
    // };
    // Decision Pool
    // const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    // const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).decisionPoolDataMap);
    // const isLoadingInDecisionPool: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDataUpdating);
    // const updateIsLoadingInDecisionPool = (is_loading: boolean) => {
    //     const isDataUpdating: boolean = is_loading;
    //     dispatch({type: decisionPoolConstants.UPDATE_IS_DATA_UPDATING, isDataUpdating});
    // };
    // const userdatabase = useSelector((state: RootState) => state.userdatabase.db);
    // const productOverviewManagerFunctions: IProductOverviewManagerFunctions = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).productOverviewManagerFunctions);
    // STATE
    const [dataInfo] = React.useState<{
        lastSelectedWorkspace: IWorkspace | undefined,
        lastSelectedFamilies: Set<string>;
    }>({
        lastSelectedWorkspace: undefined,
        lastSelectedFamilies: new Set(),
    });

    // METHODS

    // const exportDataToCsvFile = async () => {
    //     if (!isLoadingInProductOverview && filteringDataTables[contentType].length !== 0) {
    //         let exportData: string | string[] = [];
    //         const headerRow: string[] = [];
    //         Object.keys(filteringDataTables[contentType][0]).forEach((key: any, index: number) => {
    //             if (index !== 6) {
    //                 headerRow.push(key);
    //             }
    //         });
    //         exportData.push(headerRow.join(','));
    //         for (const row of filteringDataTables[contentType]) {
    //             const newRow: string[] = [];
    //             Object.values(row).forEach((value: any, index: number) => {
    //                 if (index !== 6) {
    //                     newRow.push(value);
    //                 }
    //             });
    //             exportData.push(newRow.join(','));
    //         }
    //         exportData = exportData.join('\n');
    //         const CSVFile = new Blob([exportData], { type: 'text/csv' });
    //         let temp_link = document.createElement('a');
    //         temp_link.download = "Decision_Pool_Data.csv";
    //         let url = window.URL.createObjectURL(CSVFile);
    //         temp_link.href = url;
    //         temp_link.style.display = "none";
    //         document.body.appendChild(temp_link);
    //         temp_link.click();
    //         document.body.removeChild(temp_link);
    //     }
    // };

    // const changeSelectedFamilies = async (selected_families: Set<string>) => {
    //     if (!isLoadingInProductOverview) {
    //         updateIsLoadingInProductOverview(true);
    //         // const newFilteringProductOverviewDataTable: any[] = [];
    //         // productOverviewDataTable.forEach((item: any) => {
    //         //     if (selectedFamilies.size === 0 || selected_families.has(item.product_family_id)) {
    //         //         newFilteringProductOverviewDataTable.push(item);
    //         //     }
    //         // });
    //         // updateFilteringProductOverviewDataTable(newFilteringProductOverviewDataTable);
    //         updateIsLoadingInProductOverview(false);
    //     }
    // };

    // const changeSelectedTableColumns = async (selected_table_columns: Set<string>) => {
    //     console.log(selected_table_columns);
    // };

    // const refreshProductOverviewDataAfterSelectedFamiliesChange = async () => {
    //     if (!isLoadingInProductOverview
    //         && dataInfo.lastSelectedFamilies !== selectedFamilies
    //         && selectedWorkspace !== undefined
    //     )
    //     {
    //         updateIsLoadingInProductOverview(true);
    //         dataInfo.lastSelectedFamilies = selectedFamilies;
    //         const newFilteringProductOverviewDataTable: any[] = [];
    //         productOverviewDataTable.forEach((item: any) => {
    //             if (selectedFamilies.size === 0 || selectedFamilies.has(item.product_family_id)) {
    //                 newFilteringProductOverviewDataTable.push(item);
    //             }
    //         });
    //         updateFilteringProductOverviewDataTable(newFilteringProductOverviewDataTable);
    //         updateIsLoadingInProductOverview(false);
    //     }
    // };

    const updateProductOverviewDatas = async () => {
        if (dataInfo.lastSelectedWorkspace === selectedWorkspace
            || selectedWorkspace === undefined
            || isLoadingInProductOverview
            || csWsFunctions.length === 0
        ) {
            return null;
        }
        dataInfo.lastSelectedWorkspace = selectedWorkspace;
        // console.log('START')
        dispatch(productOverviewActions.updateProductOverviewData());
        // updateIsLoadingInProductOverview(true);
        // // Getting => dataTables
        // const newDataTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
        // const newProductOverviewDataTable: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_1');
        // newDataTables.productOverview = newProductOverviewDataTable;
        // const newProductOverviewFamilyDataTable: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_2');
        // newDataTables.productOverviewFamily = newProductOverviewFamilyDataTable;
        // updateDataTables(newDataTables);
        // // Getting => totalResultTables
        // const newTotalResultTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
        // const newProductOverviewTotalResultTables: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_3');
        // const newProductOverviewTotalResultTable: any[] = [];
        // const newProductOverviewFamilyTotalResultTable: any[] = [];
        // newProductOverviewTotalResultTables.forEach((item: any) => {
        //     if (item.table_name = 'overview_product') {
        //         newProductOverviewTotalResultTable.push(item);
        //     }
        //     else {
        //         newProductOverviewFamilyTotalResultTable.push(item);
        //     }
        // });
        // newTotalResultTables.productOverview = newProductOverviewTotalResultTable;
        // newTotalResultTables.productOverviewFamily = newProductOverviewFamilyTotalResultTable;
        // updateTotalResultTables(newTotalResultTables);
        // // Getting => columnStateTables
        // const newColumnStateTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
        // const newProductOverviewColumnStateTables: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_4');
        // const newProductOverviewColumnStateTable: any[] = [];
        // const newProductOverviewFamilyColumnStateTable: any[] = [];
        // newProductOverviewColumnStateTables.forEach((item: any) => {
        //     if (item.table_name = 'overview_product') {
        //         newProductOverviewColumnStateTable.push(item);
        //     }
        //     else {
        //         newProductOverviewFamilyColumnStateTable.push(item);
        //     }
        // });
        // newColumnStateTables.productOverview = newProductOverviewColumnStateTable;
        // newColumnStateTables.productOverviewFamily = newProductOverviewFamilyColumnStateTable;
        // updateColumnStateTables(newColumnStateTables);
        // // Getting => trendReferenceColumnTables
        // const newTrendReferenceColumnTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
        // const newProductOverviewTrendReferenceColumnTables: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_5');
        // const newProductOverviewTrendReferenceColumnTable: any[] = [];
        // const newProductOverviewFamilyTrendReferenceColumnTable: any[] = [];
        // newProductOverviewTrendReferenceColumnTables.forEach((item: any) => {
        //     if (item.table_name = 'overview_product') {
        //         newProductOverviewTrendReferenceColumnTable.push(item);
        //     }
        //     else {
        //         newProductOverviewFamilyTrendReferenceColumnTable.push(item);
        //     }
        // });
        // newTrendReferenceColumnTables.productOverview = newProductOverviewTrendReferenceColumnTable;
        // newTrendReferenceColumnTables.productOverviewFamily = newProductOverviewFamilyTrendReferenceColumnTable;
        // updateTrendReferenceColumnTables(newTrendReferenceColumnTables);
        // // Getting => dropDownColumnTables
        // const newDropDownColumnTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
        // const newProductOverviewDropDownColumnTables: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_6');
        // const newProductOverviewDropDownColumnTable: any[] = [];
        // const newProductOverviewFamilyDropDownColumnTable: any[] = [];
        // newProductOverviewDropDownColumnTables.forEach((item: any) => {
        //     if (item.table_name = 'overview_product') {
        //         newProductOverviewDropDownColumnTable.push(item);
        //     }
        //     else {
        //         newProductOverviewFamilyDropDownColumnTable.push(item);
        //     }
        // });
        // newDropDownColumnTables.productOverview = newProductOverviewDropDownColumnTable;
        // newDropDownColumnTables.productOverviewFamily = newProductOverviewFamilyDropDownColumnTable;
        // updateDropDownColumnTables(newDropDownColumnTables);
        // // Getting => filterSavingTables
        // const newFilterSavingTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
        // const newProductOverviewFilterSavingTables: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_7');
        // const newProductOverviewFilterSavingTable: any[] = [];
        // const newProductOverviewFamilyFilterSavingTable: any[] = [];
        // newProductOverviewFilterSavingTables.forEach((item: any) => {
        //     if (item.table_name = 'overview_product') {
        //         newProductOverviewFilterSavingTable.push(item);
        //     }
        //     else {
        //         newProductOverviewFamilyFilterSavingTable.push(item);
        //     }
        // });
        // newFilterSavingTables.productOverview = newProductOverviewFilterSavingTable;
        // newFilterSavingTables.productOverviewFamily = newProductOverviewFamilyFilterSavingTable;
        // updateFilterSavingTables(newFilterSavingTables);
        // // 
        // const newFilteringDataTables: {productOverview: Object[]; productOverviewFamily: Object[];} = {productOverview: [], productOverviewFamily: []};
        // updateIsLoadingInProductOverview(false);
    };

    React.useEffect(() => {
        updateProductOverviewDatas();
    }, [selectedWorkspace, isLoadingInProductOverview, csWsFunctions]);

    React.useEffect(() => {
        // productOverviewManagerFunctions.updateProductOverviewManagerData = updateProductOverviewManagerData;
        // productOverviewManagerFunctions.exportDataToCsvFile = exportDataToCsvFile;
    });

    return null;
};