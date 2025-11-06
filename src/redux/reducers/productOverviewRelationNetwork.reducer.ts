import { productOverviewRelationNetworkConstants } from "../actions";

export interface IProductOverviewRelationNetworkState {
    isLoading: boolean;
    dataTable1: any[];
    dataTable2: any[];
    dataTable3: any[];
}

const initialState: IProductOverviewRelationNetworkState = {
    isLoading: false,
    dataTable1: [],
    dataTable2: [],
    dataTable3: [],
};

export function productOverviewRelationNetwork(state = initialState, action: any) {
    switch (action.type) {
        case productOverviewRelationNetworkConstants.UPDATE_IS_PRODUCT_OVERVIEW_RELATION_NETWORK_LOADING:
            return { ...state, isLoading: action.isLoading };
        case productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_1:
            return { ...state, dataTable1: action.dataTable1 };
        case productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_2:
            return { ...state, dataTable2: action.dataTable2 };
        case productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_3:
            return { ...state, dataTable3: action.dataTable3 };
        default:
            return state;
    }
}

