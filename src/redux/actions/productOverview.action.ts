import { EProductOverviewContentType } from "../reducers/productOverview.reducer";
import { productOverviewConstants } from "./constants.action";

export const productOverviewActions = {
    updateIsLoading,
    updateProductOverviewDataTable,
    updateFilteringProductOverviewDataTable,
    updateAllFamilies,
    updateSelectedFamilies,
    updateAllTableColumns,
    updateSelectedTableColumns,
    updateContentType
};

function updateIsLoading (isLoading: boolean) {
    return { type: productOverviewConstants.UPDATE_IS_PRODUCT_OVERVIEW_LOADING, isLoading };
};

function updateProductOverviewDataTable (productOverviewDataTable: Object[]) {
    return { type: productOverviewConstants.UPDATE_PRODUCT_OVERVIEW_DATA_TABLE, productOverviewDataTable };
};

function updateFilteringProductOverviewDataTable (filteringProductOverviewDataTable: Object[]) {
    return { type: productOverviewConstants.UPDATE_FILTERING_PRODUCT_OVERVIEW_DATA_TABLE, filteringProductOverviewDataTable };
};

function updateAllFamilies (allFamilies: string[]) {
    return { type: productOverviewConstants.UPDATE_ALL_FAMILIES, allFamilies };
};

function updateSelectedFamilies (selectedFamilies: Set<string>) {
    return { type: productOverviewConstants.UPDATE_SELECTED_FAMILIES, selectedFamilies };
};

function updateAllTableColumns (allTableColumns: string[]) {
    return { type: productOverviewConstants.UPDATE_ALL_TABLE_COLUMNS, allTableColumns };
};

function updateSelectedTableColumns (selectedTableColumns: Set<string>) {
    return { type: productOverviewConstants.UPDATE_SELECTED_TABLE_COLUMNS, selectedTableColumns };
};

function updateContentType (contentType: EProductOverviewContentType) {
    return { type: productOverviewConstants.UPDATE_CONTENT_TYPE, contentType };
};