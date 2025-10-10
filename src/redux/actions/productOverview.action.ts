import { overviewPageConstants } from "./constants.action";

export const productOverviewActions = {
    // Define action creators here as needed
    updateIsNeedDataRefresh,
    updateIsLoading,
};

function updateIsNeedDataRefresh(isNeedDataRefresh: boolean) {
    return { type: overviewPageConstants.UPDATE_IS_NEED_DATA_REFRESH, isNeedDataRefresh };
};

function updateIsLoading(isLoading: boolean) {
    return { type: overviewPageConstants.UPDATE_IS_LOADING, isLoading };
};