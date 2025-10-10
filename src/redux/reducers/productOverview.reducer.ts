import { overviewPageConstants } from "../actions";

interface IProductOverviewState {
    isNeedDataRefresh: boolean;
    isLoading: boolean;

};

const initialState: IProductOverviewState = {
    isNeedDataRefresh: false,
    isLoading: false,
};

export function productOverview(state = initialState, action: any) {
    switch (action.type) {
        case overviewPageConstants.UPDATE_IS_NEED_DATA_REFRESH:
            return { ...state, isNeedDataRefresh: action.isNeedDataRefresh };
        case overviewPageConstants.UPDATE_IS_LOADING:
            return { ...state, isLoading: action.isLoading };
        default:
            return state;
    }
};