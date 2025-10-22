import { IProductOverviewDataTableElement } from "../../components/pages/productOverview/models/productOverviewTableElements";
import { productOverviewConstants } from "../actions";

export interface IProductOverviewManagerFunctions {
    changeSelectedFamilies: (selected_families: Set<string>) => void;
    changeSelectedTableColumns: (selected_table_columns: Set<string>) => void;
    updateProductOverviewManagerData: () => void;
}

export interface IProductOverviewState {
    isLoading: boolean;
    productOverviewDataTable: IProductOverviewDataTableElement[];
    filteringProductOverviewDataTable: IProductOverviewDataTableElement[];
    allFamilies: string[];
    selectedFamilies: Set<string>;
    allTableColumns: string[];
    selectedTableColumns: Set<string>;
    productOverviewManagerFunctions: IProductOverviewManagerFunctions;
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
    },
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
        default:
            return state;
    }
};