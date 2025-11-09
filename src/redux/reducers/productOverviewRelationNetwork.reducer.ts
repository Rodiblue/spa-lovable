import { ICsFunction } from "../../models";
import { productOverviewRelationNetworkConstants } from "../actions";

export interface IProductOverviewRelationNetworkState {
    isLoading: boolean;
    dataTableProducts: any[];
    dataTableCustomers: any[];
    dataTableMaterials: any[];
    dataTableSuppliers: any[];
    productRelationNetworkFunc: ICsFunction | undefined;
}

const initialState: IProductOverviewRelationNetworkState = {
    isLoading: false,
    dataTableProducts: [],
    dataTableCustomers: [],
    dataTableMaterials: [],
    dataTableSuppliers: [],
    productRelationNetworkFunc: undefined,
};

export function productOverviewRelationNetwork(state = initialState, action: any) {
    switch (action.type) {
        case productOverviewRelationNetworkConstants.UPDATE_IS_PRODUCT_OVERVIEW_RELATION_NETWORK_LOADING:
            return { ...state, isLoading: action.isLoading };
        case productOverviewRelationNetworkConstants.UPDATE_PRODUCT_RELATION_NETWORK_FUNC:
            return { ...state, productRelationNetworkFunc: action.productRelationNetworkFunc };
        case productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_PRODUCTS:
            return { ...state, dataTableProducts: action.dataTableProducts };
        case productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_CUSTOMERS:
            return { ...state, dataTableCustomers: action.dataTableCustomers };
        case productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_MATERIALS:
            return { ...state, dataTableMaterials: action.dataTableMaterials };
        case productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_SUPPLIERS:
            return { ...state, dataTableSuppliers: action.dataTableSuppliers };
        default:
            return state;
    }
}

