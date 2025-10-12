import { overviewPageConstants } from "./constants.action";

export const productOverviewActions = {
    // Define action creators here as needed
    updateIsNeedDataRefresh,
    updateIsLoading,
    updateProductOverviewData,
    updateFilteringProductOverviewData,
    updateSelectedCategories,
};

function updateIsNeedDataRefresh(isNeedDataRefresh: boolean) {
    return { type: overviewPageConstants.UPDATE_IS_NEED_DATA_REFRESH, isNeedDataRefresh };
};

function updateIsLoading(isLoading: boolean) {
    return { type: overviewPageConstants.UPDATE_IS_LOADING, isLoading };
};

function updateProductOverviewData(productOverviewData: Object[]) {
    return { type: overviewPageConstants.UPDATE_PRODUCT_OVERVIEW_DATA, productOverviewData };
};

function updateFilteringProductOverviewData(filteringProductOverviewData: Object[]) {
    return { type: overviewPageConstants.UPDATE_FILTERING_PRODUCT_OVERVIEW_DATA, filteringProductOverviewData };
};

function updateSelectedCategories(selectedCategories: Set<string>) {
    return { type: overviewPageConstants.UPDATE_SELECTED_CATEGORIES, selectedCategories };
};