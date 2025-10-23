import { productOverviewConstants } from "../actions";

export enum EProductOverviewContentType {
    PRODUCT_OVERVIEW,
    PRODUCT_OVERVIEW_FAMILY
}

export interface IProductOverviewManagerFunctions {
    changeSelectedFamilies: (selected_families: Set<string>) => void;
    changeSelectedTableColumns: (selected_table_columns: Set<string>) => void;
    updateProductOverviewManagerData: () => void;
    exportDataToCsvFile: () => void;
}

export interface IProductOverviewState {
    isLoading: boolean;
    dataTables: {productOverviewDataTable: Object[]; productOverviewFamilyDataTable: Object[];};
    productOverviewDataTable: Object[]; // =>
    filteringProductOverviewDataTable: Object[]; // =>
    productOverviewFamilyDataTable: Object[]; // =>
    filteringProductOverviewFamilyDataTable: Object[]; // =>
    filteringDataTables: {filteringProductOverviewDataTable: Object[]; filteringProductOverviewFamilyDataTable: Object[];};
    allFamilies: string[]; // delete
    selectedFamilies: Set<string>; // delete
    allTableColumns: string[]; // delete
    selectedTableColumns: Set<string>; // delete
    totalResultTables: {productOverview: Object[]; productOverviewFamily: Object[];};
    columnStateTables: {productOverview: Object[]; productOverviewFamily: Object[];};
    trendReferenceColumnTables: {productOverview: Object[]; productOverviewFamily: Object[];};
    dropDownColumnTables: {productOverview: Object[]; productOverviewFamily: Object[];};
    filterSavingTables: {productOverview: Object[]; productOverviewFamily: Object[];};
    productOverviewManagerFunctions: IProductOverviewManagerFunctions;
    contentType: EProductOverviewContentType;
};

const initialState: IProductOverviewState = {
    isLoading: false,
    productOverviewDataTable: [],
    filteringProductOverviewDataTable: [],
    allFamilies: [],
    selectedFamilies: new Set(),
    allTableColumns: [],
    selectedTableColumns: new Set(),
    productOverviewManagerFunctions: {
        changeSelectedFamilies: (selected_families: Set<string>) => {selected_families},
        changeSelectedTableColumns: (selected_table_columns: Set<string>) => {selected_table_columns},
        updateProductOverviewManagerData: () => {},
        exportDataToCsvFile: () => {},
    },
    contentType: EProductOverviewContentType.PRODUCT_OVERVIEW,
};

export function productOverview(state = initialState, action: any) {
    switch (action.type) {
        case productOverviewConstants.UPDATE_IS_PRODUCT_OVERVIEW_LOADING:
            return { ...state, isLoading: action.isLoading };
        case productOverviewConstants.UPDATE_PRODUCT_OVERVIEW_DATA_TABLE:
            return { ...state, productOverviewDataTable: action.productOverviewDataTable };
        case productOverviewConstants.UPDATE_FILTERING_PRODUCT_OVERVIEW_DATA_TABLE:
            return { ...state, filteringProductOverviewDataTable: action.filteringProductOverviewDataTable };
        case productOverviewConstants.UPDATE_ALL_FAMILIES:
            return { ...state, allFamilies: action.allFamilies };
        case productOverviewConstants.UPDATE_SELECTED_FAMILIES:
            return { ...state, selectedFamilies: action.selectedFamilies };
        case productOverviewConstants.UPDATE_ALL_TABLE_COLUMNS:
            return { ...state, allTableColumns: action.allTableColumns };
        case productOverviewConstants.UPDATE_SELECTED_TABLE_COLUMNS:
            return { ...state, selectedTableColumns: action.selectedTableColumns };
        case productOverviewConstants.UPDATE_CONTENT_TYPE:
            return {...state, contentType: action.contentType};
        default:
            return state;
    }
};