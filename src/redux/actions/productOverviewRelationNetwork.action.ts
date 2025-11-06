import { AnyAction, ThunkAction } from "@reduxjs/toolkit";
import { productOverviewRelationNetworkConstants } from "./constants.action";
import { RootState } from "../reducers";
import { dataService } from "../../services";
import { ICsFunction } from "../../models";

export const productOverviewRelationNetworkActions = {
    updateIsLoading,
    updateDataTable1,
    updateDataTable2,
    updateDataTable3,
    // THUNK
    updateProductOverviewRelationNetworkData,
};

function updateIsLoading (isLoading: boolean) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_IS_PRODUCT_OVERVIEW_RELATION_NETWORK_LOADING, isLoading };
}

function updateDataTable1 (dataTable1: any[]) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_1, dataTable1 };
}

function updateDataTable2 (dataTable2: any[]) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_2, dataTable2 };
}

function updateDataTable3 (dataTable3: any[]) {
    return { type: productOverviewRelationNetworkConstants.UPDATE_DATA_TABLE_3, dataTable3 };
}

// THUNK

function updateProductOverviewRelationNetworkData (): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        const productOverviewRelationNetworkFunction: ICsFunction | undefined = state.csFunctions.csWsFunctions.find((func: ICsFunction) => func.csFunctionCategoryId === 19);
        if (state.appData.selectedWorkspace !== undefined && productOverviewRelationNetworkFunction !== undefined) {
            const changingFunctionId: string = productOverviewRelationNetworkFunction.id.split('-').join('mynr');
            dispatch(updateIsLoading(true));
            // Getting => dataTable1
            const newDataTable1: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_1`);
            dispatch(updateDataTable1(newDataTable1));
            // Getting => dataTable2
            const newDataTable2: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_2`);
            console.log("newDataTable2", newDataTable2);
            dispatch(updateDataTable2(newDataTable2));
            // Getting => dataTable3
            const newDataTable3: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_3`);
            dispatch(updateDataTable3(newDataTable3));
            dispatch(updateIsLoading(false));
        }
    };
}

