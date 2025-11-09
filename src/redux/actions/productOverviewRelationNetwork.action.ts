import { AnyAction, ThunkAction } from "@reduxjs/toolkit";
import { productOverviewRelationNetworkConstants } from "./constants.action";
import { RootState } from "../reducers";
import { dataService } from "../../services";
import { ICsFunction } from "../../models";

export const productOverviewRelationNetworkActions = {
    updateIsLoading,
    updateDataTableProducts,
    updateDataTableCustomers,
    updateDataTableMaterials,
    updateDataTableSuppliers,
    // THUNK
    updateProductOverviewRelationNetworkData,
};

function updateIsLoading (isLoading: boolean) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_IS_PRODUCT_OVERVIEW_RELATION_NETWORK_LOADING, isLoading };
}

function updateDataTableProducts (dataTableProducts: any[]) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_PRODUCTS, dataTableProducts };
}

function updateDataTableCustomers (dataTableCustomers: any[]) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_CUSTOMERS, dataTableCustomers };
}

function updateDataTableMaterials (dataTableMaterials: any[]) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_MATERIALS, dataTableMaterials };
}

function updateDataTableSuppliers (dataTableSuppliers: any[]) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_SUPPLIERS, dataTableSuppliers };
}

// THUNK

function updateProductOverviewRelationNetworkData (): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        const productOverviewRelationNetworkFunction: ICsFunction | undefined = state.csFunctions.csWsFunctions.find((func: ICsFunction) => func.csFunctionCategoryId === 19);
        if (state.appData.selectedWorkspace !== undefined && productOverviewRelationNetworkFunction !== undefined) {
            const changingFunctionId: string = productOverviewRelationNetworkFunction.id.split('-').join('mynr');
            dispatch(updateIsLoading(true));
            // Getting => dataTableProducts
            const newDataTableProducts: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_1`);
            dispatch(updateDataTableProducts(newDataTableProducts));
            // Getting => dataTableCustomers
            const newDataTableCustomers: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_2`);
            console.log("newDataTable2", newDataTable2);
            dispatch(updateDataTableCustomers(newDataTableCustomers));
            // Getting => dataTableMaterials
            const newDataTableMaterials: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_3`);
            dispatch(updateDataTableMaterials(newDataTableMaterials));
            // Getting => dataTableSuppliers
            const newDataTableSuppliers: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_4`);
            dispatch(updateDataTableSuppliers(newDataTableSuppliers));
            dispatch(updateIsLoading(false));
        }
    };
}

