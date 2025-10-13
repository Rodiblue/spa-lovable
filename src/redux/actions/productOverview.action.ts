import { productOverviewConstants } from "./constants.action";

export const productOverviewActions = {
    // Define action creators here as needed
    updateIsNeedDataRefresh,
    updateIsLoading,
    updateProductOverviewData,
    updateFilteringProductOverviewData,
    updateSelectedCategories,
};

function updateIsNeedDataRefresh(isNeedDataRefresh: boolean) {
    return { type: productOverviewConstants.UPDATE_IS_NEED_DATA_REFRESH, isNeedDataRefresh };
};

function updateIsLoading(isLoading: boolean) {
    return { type: productOverviewConstants.UPDATE_IS_PRODUCT_OVERVIEW_LOADING, isLoading };
};

function updateProductOverviewData(productOverviewData: Object[]) {
    return { type: productOverviewConstants.UPDATE_PRODUCT_OVERVIEW_DATA, productOverviewData };
};

function updateFilteringProductOverviewData(filteringProductOverviewData: Object[]) {
    return { type: productOverviewConstants.UPDATE_FILTERING_PRODUCT_OVERVIEW_DATA, filteringProductOverviewData };
};

function updateSelectedCategories(selectedCategories: Set<string>) {
    return { type: productOverviewConstants.UPDATE_SELECTED_CATEGORIES, selectedCategories };
};