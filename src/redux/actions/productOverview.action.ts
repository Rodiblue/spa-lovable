import { AnyAction, ThunkAction } from "@reduxjs/toolkit";
import { EProductOverviewContentType } from "../reducers/productOverview.reducer";
import { productOverviewConstants } from "./constants.action";
import { RootState } from "../reducers";
import { dataService } from "../../services";
import { ICsFunction } from "../../models";

export const productOverviewActions = {
    updateIsLoading,
    updateContentType,
    updateDataTables,
    updateFilteringDataTables,
    updateTotalResultTables,
    updateColumnStateTables,
    updateTrendReferenceColumnTables,
    updateDropDownColumnTables,
    updateFilterSavingTables,
    updateSelectedElements,
    // THUNK
    exportDataToCsvFile,
    updateProductOverviewData,
};

function updateIsLoading (isLoading: boolean) {
    return { type: productOverviewConstants.UPDATE_IS_PRODUCT_OVERVIEW_LOADING, isLoading };
};

function updateContentType (contentType: EProductOverviewContentType) {
    return { type: productOverviewConstants.UPDATE_CONTENT_TYPE, contentType };
};

function updateDataTables (dataTables: {productOverview: any[]; productOverviewFamily: any[];}) {
    return { type: productOverviewConstants.UPDATE_DATA_TABLES, dataTables };
};

function updateFilteringDataTables (filteringDataTables: {productOverview: any[]; productOverviewFamily: any[];}) {
    return { type: productOverviewConstants.UPDATE_FILTERING_DATA_TABLES, filteringDataTables };
};

function updateTotalResultTables (totalResultTables: {productOverview: any[]; productOverviewFamily: any[];}) {
    return { type: productOverviewConstants.UPDATE_TOTAL_RESULT_TABLES, totalResultTables };
};

function updateColumnStateTables (columnStateTables: {productOverview: any[]; productOverviewFamily: any[];}) {
    return { type: productOverviewConstants.UPDATE_COLUMN_STATE_TABLES, columnStateTables };
};

function updateTrendReferenceColumnTables (trendReferenceColumnTables: {productOverview: any[]; productOverviewFamily: any[];}) {
    return { type: productOverviewConstants.UPDATE_TREND_REFERENCE_COLUMN_TABLES, trendReferenceColumnTables };
};

function updateDropDownColumnTables (dropDownColumnTables: {productOverview: any[]; productOverviewFamily: any[];}) {
    return { type: productOverviewConstants.UPDATE_DROP_DOWN_COLUMN_TABLES, dropDownColumnTables };
};

function updateFilterSavingTables (filterSavingTables: {productOverview: any[]; productOverviewFamily: any[];}) {
    return { type: productOverviewConstants.UPDATE_FILTER_SAVING_TABLES, filterSavingTables };
};

function updateSelectedElements (selectedElements: {productOverview: any[]; productOverviewFamily: any[];}) {
    return {type: productOverviewConstants.UPDATE_SELECTED_ELEMENTS, selectedElements};
};

// THUNK

function exportDataToCsvFile (): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        if (!state.productOverview.isLoading && state.productOverview.filteringDataTables[state.productOverview.contentType].length !== 0) {
            dispatch(updateIsLoading(true));
            let exportData: string | string[] = [];
            const headerRow: string[] = [];
            Object.keys(state.productOverview.filteringDataTables[state.productOverview.contentType][0]).forEach((key: any, index: number) => {
                if (index !== 6) {
                    headerRow.push(key);
                }
            });
            exportData.push(headerRow.join(','));
            for (const row of state.productOverview.filteringDataTables[state.productOverview.contentType]) {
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
            dispatch(updateIsLoading(false));
        }
    };
};

function updateProductOverviewData (): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        console.log('EPE')
        const state: RootState = getState();
        const productOverviewFunction: ICsFunction | undefined = state.csFunctions.csWsFunctions.find((func: ICsFunction) => func.csFunctionCategoryId === 18);
        if (state.appData.selectedWorkspace !== undefined && productOverviewFunction !== undefined) {
            const changingFunctionId: string = productOverviewFunction.id.split('-').join('mynr');
            dispatch(updateIsLoading(true));
            // Getting => dataTables
            const newDataTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
            const newProductOverviewDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_1`);
            console.log(newProductOverviewDataTable);
            newDataTables.productOverview = newProductOverviewDataTable;
            const newProductOverviewFamilyDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_2`);
            newDataTables.productOverviewFamily = newProductOverviewFamilyDataTable;
            dispatch(updateDataTables(newDataTables));
            // Getting => totalResultTables
            const newTotalResultTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
            const newProductOverviewTotalResultTables: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_3`);
            const newProductOverviewTotalResultTable: any[] = [];
            const newProductOverviewFamilyTotalResultTable: any[] = [];
            newProductOverviewTotalResultTables.forEach((item: any) => {
                if (item.table_name = `apdm_${changingFunctionId}_1`) {
                    newProductOverviewTotalResultTable.push(item);
                }
                if (item.table_name = `apdm_${changingFunctionId}_2`) {
                    newProductOverviewFamilyTotalResultTable.push(item);
                }
            });
            newTotalResultTables.productOverview = newProductOverviewTotalResultTable;
            newTotalResultTables.productOverviewFamily = newProductOverviewFamilyTotalResultTable;
            dispatch(updateTotalResultTables(newTotalResultTables));
            // Getting => columnStateTables
            const newColumnStateTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
            const newProductOverviewColumnStateTables: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_4`);
            console.log(newProductOverviewColumnStateTables)
            // sorting column state data
            const newProductOverviewColumnStateMap: Map<number, any> = new Map();
            const newProductOverviewFamilyColumnStateMap: Map<number, any> = new Map();
            newProductOverviewColumnStateTables.forEach((item: any) => {
                if (item.table_name = `apdm_${changingFunctionId}_2`) {
                    console.log(item.table_name)
                    console.log(item.column_name)
                    newProductOverviewFamilyColumnStateMap.set(item.order, item);
                    console.log(newProductOverviewFamilyColumnStateMap)
                }
                if (item.table_name = `apdm_${changingFunctionId}_1`) {
                    console.log(item.table_name)
                    console.log(item.column_name)
                    newProductOverviewColumnStateMap.set(item.order, item);
                    console.log(newProductOverviewColumnStateMap)
                }
            });
            console.log(newProductOverviewColumnStateMap)
            console.log(newProductOverviewFamilyColumnStateMap)
            const newProductOverviewColumnStateTable: any[] = [];
            const newProductOverviewFamilyColumnStateTable: any[] = [];
            for (let i: number= 0; i < newProductOverviewColumnStateMap.size; ++i) {
                newProductOverviewColumnStateTable.push(newProductOverviewColumnStateMap.get(i + 1));
            }
            for (let i: number= 0; i < newProductOverviewFamilyColumnStateMap.size; ++i) {
                newProductOverviewFamilyColumnStateTable.push(newProductOverviewFamilyColumnStateMap.get(i + 1));
            }
            console.log(newColumnStateTables)
            newColumnStateTables.productOverview = newProductOverviewColumnStateTable;
            newColumnStateTables.productOverviewFamily = newProductOverviewFamilyColumnStateTable;
            dispatch(updateColumnStateTables(newColumnStateTables));
            // Getting => trendReferenceColumnTables
            const newTrendReferenceColumnTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
            const newProductOverviewTrendReferenceColumnTables: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_5`);
            const newProductOverviewTrendReferenceColumnTable: any[] = [];
            const newProductOverviewFamilyTrendReferenceColumnTable: any[] = [];
            newProductOverviewTrendReferenceColumnTables.forEach((item: any) => {
                if (item.table_name = `apdm_${changingFunctionId}_1`) {
                    newProductOverviewTrendReferenceColumnTable.push(item);
                }
                if (item.table_name = `apdm_${changingFunctionId}_2`) {
                    newProductOverviewFamilyTrendReferenceColumnTable.push(item);
                }
            });
            newTrendReferenceColumnTables.productOverview = newProductOverviewTrendReferenceColumnTable;
            newTrendReferenceColumnTables.productOverviewFamily = newProductOverviewFamilyTrendReferenceColumnTable;
            dispatch(updateTrendReferenceColumnTables(newTrendReferenceColumnTables));
            // Getting => dropDownColumnTables
            const newDropDownColumnTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
            const newProductOverviewDropDownColumnTables: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_6`);
            const newProductOverviewDropDownColumnTable: any[] = [];
            const newProductOverviewFamilyDropDownColumnTable: any[] = [];
            newProductOverviewDropDownColumnTables.forEach((item: any) => {
                if (item.table_name = `apdm_${changingFunctionId}_1`) {
                    newProductOverviewDropDownColumnTable.push(item);
                }
                if (item.table_name = `apdm_${changingFunctionId}_2`) {
                    newProductOverviewFamilyDropDownColumnTable.push(item);
                }
            });
            newDropDownColumnTables.productOverview = newProductOverviewDropDownColumnTable;
            newDropDownColumnTables.productOverviewFamily = newProductOverviewFamilyDropDownColumnTable;
            dispatch(updateDropDownColumnTables(newDropDownColumnTables));
            // Getting => filterSavingTables
            const newFilterSavingTables: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: [], productOverviewFamily: []};
            const newProductOverviewFilterSavingTables: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_7`);
            const newProductOverviewFilterSavingTable: any[] = [];
            const newProductOverviewFamilyFilterSavingTable: any[] = [];
            newProductOverviewFilterSavingTables.forEach((item: any) => {
                if (item.table_name = `apdm_${changingFunctionId}_1`) {
                    newProductOverviewFilterSavingTable.push(item);
                }
                if (item.table_name = `apdm_${changingFunctionId}_2`) {
                    newProductOverviewFamilyFilterSavingTable.push(item);
                }
            });
            newFilterSavingTables.productOverview = newProductOverviewFilterSavingTable;
            newFilterSavingTables.productOverviewFamily = newProductOverviewFamilyFilterSavingTable;
            dispatch(updateFilterSavingTables(newFilterSavingTables));
            // filteringDataTables
            // const newFilteringDataTables: {productOverview: any[]; productOverviewFamily: any[];} = newDataTables;
            // const newProductOverviewFilteringDataTable: any[] = [];
            // const newProductOverviewFamilyFilteringDataTable: any[] = [];
            // newFilterSavingTables.productOverview.forEach(() => {

            // });
            dispatch(updateFilteringDataTables(newDataTables));
            // 
            dispatch(updateIsLoading(false));
        }
    };
};

