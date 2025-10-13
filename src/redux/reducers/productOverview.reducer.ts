import { productOverviewConstants } from "../actions";

export interface IProductOverviewState {
    isNeedDataRefresh: boolean;
    isLoading: boolean;
    productOverviewData: Object[];
    filteringProductOverviewData: Object[];
    allFamilies: string[];
    selectedFamilies: Set<string>;
    elementsToChangeSelectedFamilies: Set<string>;
};

const initialState: IProductOverviewState = {
    isNeedDataRefresh: false,
    isLoading: false,
    productOverviewData: [],
    filteringProductOverviewData: [],
    allFamilies: [],
    selectedFamilies: new Set(),
    elementsToChangeSelectedFamilies: new Set(),
};

export function productOverview(state = initialState, action: any) {
    switch (action.type) {
        case productOverviewConstants.UPDATE_IS_NEED_DATA_REFRESH:
            return { ...state, isNeedDataRefresh: action.isNeedDataRefresh };
        case productOverviewConstants.UPDATE_IS_PRODUCT_OVERVIEW_LOADING:
            return { ...state, isLoading: action.isLoading };
        case productOverviewConstants.UPDATE_PRODUCT_OVERVIEW_DATA:
            return { ...state, productOverviewData: action.productOverviewData };
        case productOverviewConstants.UPDATE_FILTERING_PRODUCT_OVERVIEW_DATA:
            return { ...state, filteringProductOverviewData: action.filteringProductOverviewData };
        case productOverviewConstants.UPDATE_ALL_FAMILIES:
            return { ...state, allFamilies: action.allFamilies };
        case productOverviewConstants.UPDATE_SELECTED_FAMILIES:
            return { ...state, selectedFamilies: action.selectedFamilies };
        case productOverviewConstants.UPDATE_ELEMENTS_TO_CHANGE_SELECTED_FAMILIES:
            return { ...state, elementsToChangeSelectedFamilies: action.elementsToChangeSelectedFamilies };
        default:
            return state;
    }
};