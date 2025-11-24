import { productOverviewConstants } from "../actions";

export enum EProductOverviewContentType {
    PRODUCT_OVERVIEW = 'productOverview',
    PRODUCT_OVERVIEW_FAMILY = 'productOverviewFamily'
}

export interface IProductOverviewState {
    isLoading: boolean;
    contentType: EProductOverviewContentType;
    dataTables: {productOverview: any[]; productOverviewFamily: any[];};
    filteringDataTables: {productOverview: any[]; productOverviewFamily: any[];};
    totalResultTables: {productOverview: any[]; productOverviewFamily: any[];};
    columnStateTables: {productOverview: any[]; productOverviewFamily: any[];};
    trendReferenceColumnTables: {productOverview: any[]; productOverviewFamily: any[];};
    dropDownColumnTables: {productOverview: any[]; productOverviewFamily: any[];};
    filterSavingTables: {productOverview: any[]; productOverviewFamily: any[];};
    selectedElements: {productOverview: any[]; productOverviewFamily: any[];};
    isAddElementsInDecisionPoolPopupVisible: boolean;
};

const initialState: IProductOverviewState = {
    isLoading: false,
    contentType: EProductOverviewContentType.PRODUCT_OVERVIEW,
    dataTables: {productOverview: [], productOverviewFamily: []},
    filteringDataTables: {productOverview: [], productOverviewFamily: []},
    totalResultTables: {productOverview: [], productOverviewFamily: []},
    columnStateTables: {productOverview: [], productOverviewFamily: []},
    trendReferenceColumnTables: {productOverview: [], productOverviewFamily: []},
    dropDownColumnTables: {productOverview: [], productOverviewFamily: []},
    filterSavingTables: {productOverview: [], productOverviewFamily: []},
    selectedElements: {productOverview: [], productOverviewFamily: []},
    isAddElementsInDecisionPoolPopupVisible: false,
};

export function productOverview(state = initialState, action: any) {
    switch (action.type) {
        case productOverviewConstants.UPDATE_IS_PRODUCT_OVERVIEW_LOADING:
            return { ...state, isLoading: action.isLoading };
        case productOverviewConstants.UPDATE_CONTENT_TYPE:
            return {...state, contentType: action.contentType };
        case productOverviewConstants.UPDATE_DATA_TABLES:
            return {...state, dataTables: action.dataTables };
        case productOverviewConstants.UPDATE_FILTERING_DATA_TABLES:
            return {...state, filteringDataTables: action.filteringDataTables };
        case productOverviewConstants.UPDATE_TOTAL_RESULT_TABLES:
            return {...state, totalResultTables: action.totalResultTables };
        case productOverviewConstants.UPDATE_COLUMN_STATE_TABLES:
            return {...state, columnStateTables: action.columnStateTables };
        case productOverviewConstants.UPDATE_TREND_REFERENCE_COLUMN_TABLES:
            return {...state, trendReferenceColumnTables: action.trendReferenceColumnTables };
        case productOverviewConstants.UPDATE_DROP_DOWN_COLUMN_TABLES:
            return {...state, dropDownColumnTables: action.dropDownColumnTables };
        case productOverviewConstants.UPDATE_FILTER_SAVING_TABLES:
            return {...state, filterSavingTables: action.filterSavingTables };
        case productOverviewConstants.UPDATE_SELECTED_ELEMENTS:
            return {...state, selectedElements: action.selectedElements};
        case productOverviewConstants.UPDATE_IS_ADD_ELEMENTS_IN_DECISION_POOL_POPUP_VISIBLE:
            return {...state, isAddElementsInDecisionPoolPopupVisible: action.isAddElementsInDecisionPoolPopupVisible};
        default:
            return state;
    }
};