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

            // [ ] Catch Errors maybe
            // help functions
                // get the index table
            const indexTable: any[] = await dataService.getTableDataForWorkspace(
                state.appData.selectedWorkspace.id, 
                `apdm_${changingFunctionId}_index`
                );
                
                const tableMapping: Map<string, string> = new Map();
                indexTable.forEach((row: any) => {
                    if (row.table_label_name && row.table_name) {
                        tableMapping.set(row.table_label_name, row.table_name);
                    }
                });

            const productsTableName = tableMapping.get('dim_product');
            const customersTableName = tableMapping.get('dim_customer');
            const materialsTableName = tableMapping.get('dim_material');
            const suppliersTableName = tableMapping.get('dim_supplier');

            dispatch(updateIsLoading(true));
            // Getting => dataTableProducts
            if (productsTableName) {
                const newDataTableProducts: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, productsTableName);
                console.log("newDataTableProducts", newDataTableProducts, productsTableName);
                dispatch(updateDataTableProducts(newDataTableProducts));
            }
            // Getting => dataTableCustomers
            if (customersTableName) {
                const newDataTableCustomers: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, customersTableName);
                console.log("newDataTableCustomers", newDataTableCustomers, customersTableName);
                dispatch(updateDataTableCustomers(newDataTableCustomers));
            }
            // Getting => dataTableMaterials
            if (materialsTableName) {
                const newDataTableMaterials: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, materialsTableName);
                console.log("newDataTableMaterials", newDataTableMaterials, materialsTableName);
                dispatch(updateDataTableMaterials(newDataTableMaterials));
            }
            // Getting => dataTableSuppliers
            if (suppliersTableName) {
                const newDataTableSuppliers: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, suppliersTableName);
                console.log("ewDataTableSuppliers", newDataTableSuppliers, suppliersTableName);
                dispatch(updateDataTableSuppliers(newDataTableSuppliers));
            }
            dispatch(updateIsLoading(false));
        }
    };
}

