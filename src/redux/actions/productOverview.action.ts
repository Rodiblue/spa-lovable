import { productOverviewConstants } from "./constants.action";

export const productOverviewActions = {
    updateIsLoading,
    updateProductOverviewData,
    updateFilteringProductOverviewData,
    updateAllFamilies,
    updateSelectedFamilies,
    updateAllTableColumns,
    updateSelectedTableColumns,
};

function updateIsLoading (isLoading: boolean) {
    return { type: productOverviewConstants.UPDATE_IS_PRODUCT_OVERVIEW_LOADING, isLoading };
};

function updateProductOverviewData (productOverviewData: Object[]) {
    return { type: productOverviewConstants.UPDATE_PRODUCT_OVERVIEW_DATA, productOverviewData };
};

function updateFilteringProductOverviewData (filteringProductOverviewData: Object[]) {
    return { type: productOverviewConstants.UPDATE_FILTERING_PRODUCT_OVERVIEW_DATA, filteringProductOverviewData };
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