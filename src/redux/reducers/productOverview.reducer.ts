import { productOverviewConstants } from "../actions";

export interface IProductOverviewState {
    isLoading: boolean;
    productOverviewData: Object[];
    filteringProductOverviewData: Object[];
    allFamilies: string[];
    selectedFamilies: Set<string>;
};

const initialState: IProductOverviewState = {
    isLoading: false,
    productOverviewData: [],
    filteringProductOverviewData: [],
    allFamilies: [],
    selectedFamilies: new Set(),
};

export function productOverview(state = initialState, action: any) {
    switch (action.type) {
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
        default:
            return state;
    }
};