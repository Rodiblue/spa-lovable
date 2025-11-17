import { Action, ThunkAction } from "@reduxjs/toolkit";
import { productOverviewRelationNetworkConstants } from "./constants.action";
import { RootState } from "../reducers";
import { dataService } from "../../services";
import { ICsFunction } from "../../models";
import { ICsFunctionParameter } from "../../models";
import { csFunctionActions } from "./csFunction.action";
import { csFunctionService } from "../../services/csFunction.service";

export const productOverviewRelationNetworkActions = {
    updateIsLoading,
    updateDataTableProducts,
    updateDataTableCustomers,
    updateDataTableMaterials,
    updateDataTableSuppliers,
    updateProductRelationNetworkFunc,
    // THUNK
    triggerProductRelationNetworkCalculation,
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

function updateProductRelationNetworkFunc(productRelationNetworkFunc: ICsFunction | undefined) {
    return { 
        type: productOverviewRelationNetworkConstants.UPDATE_PRODUCT_RELATION_NETWORK_FUNC, 
        productRelationNetworkFunc 
    };
}

// THUNK

function triggerProductRelationNetworkCalculation(
    selectedProducts: any[]
): ThunkAction<Promise<void>, RootState, unknown, Action> {  // ← Action statt AnyAction
    return async (dispatch, getState) => {
        const state: RootState = getState();
        const productRelationNetworkFunc = state.productOverviewRelationNetwork.productRelationNetworkFunc;
        const selectedWorkspace = state.appData.selectedWorkspace;
        const userId = state.authentication.user.id;

        if (!productRelationNetworkFunc || !selectedWorkspace || selectedProducts.length === 0) {
            console.error("Missing required data for product relation network calculation");
            return;
        }

        dispatch(updateIsLoading(true));

        try {
            const selectedObjects = selectedProducts.map(product => {
                const productId = product.productId || product.id || product.product_id || product.product_family_id || product._uuid || '';
                const entityType = product.entity || '';
                
                return { [productId]: entityType };
            });

            console.log('Selected Objects:', selectedObjects);

            let defaultVal: string | undefined;
            productRelationNetworkFunc.csFunctionParameters.forEach((param: ICsFunctionParameter) => {
                const selectedObjectsParam = productRelationNetworkFunc.csFunctionParameters.find((param: ICsFunctionParameter) => param.parameterName === 'selected_objects');
                if (param.parameterName === 'selected_objects') {
                    param.defaultValue = JSON.stringify(selectedObjects);
                }
                defaultVal = selectedObjectsParam.defaultValue !== undefined ? String(selectedObjectsParam.defaultValue) : undefined;
            });

            const functionId: string = productRelationNetworkFunc.id;

            const response = await csFunctionService.updateFunctionDict(
                functionId, 
                productRelationNetworkFunc
            );

            console.log('Product Relation Network - Function Dict Update:', response, defaultVal);

            const csFunctionParameters: ICsFunctionParameter[] = [{
            id : "cd730c3c-6a99-4c32-b071-daf99d083d13",
            parameterNo: 1,
            parameterGroup: 1,
            parameterName: "selected_objects",
            displayParameterName: "Select Object for Relations",
            isRequired: true,
            defaultValue: defaultVal ?? '[]',
            csFunctionParameterTypeId: 1,
            csFunctionParameterTypeType: "value_text",
            setNewId: () => {}
        }];
        dispatch(csFunctionService.callTemplateFunction( // Service or Action?
            19,
            state.authentication.user.id,
            state.appData.selectedWorkspace!.id,
            csFunctionParameters,
        ) as any);

/*             if (response.success) {
                await dispatch(csFunctionActions.callFunction(
                    functionId,
                    productRelationNetworkFunc.csFunctionCategoryId,
                    userId,
                    selectedWorkspace.id,
                    productRelationNetworkFunc.csFunctionParameters,
                    true,  // showMessage
                    false  // refreshDependent
                ) as any);
            } */
        } catch (error) {
            console.error('product relation network calculation error:', error);
            dispatch(updateIsLoading(false));
        }
    };
}

function updateProductOverviewRelationNetworkData (): ThunkAction<Promise<void>, RootState, unknown, Action> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        const productOverviewRelationNetworkFunction: ICsFunction | undefined = state.csFunctions.csWsFunctions.find((func: ICsFunction) => func.csFunctionCategoryId === 19);
            
        if (state.appData.selectedWorkspace !== undefined && productOverviewRelationNetworkFunction !== undefined) {
            const changingFunctionId: string = productOverviewRelationNetworkConstants.PRODUCT_RELATION_FUNCTION_ID.split('-').join('mynr');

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

