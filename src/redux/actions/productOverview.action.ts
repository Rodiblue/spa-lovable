import { EProductOverviewContentType } from "../reducers/productOverview.reducer";
import { productOverviewConstants } from "./constants.action";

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