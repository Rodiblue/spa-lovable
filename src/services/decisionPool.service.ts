import { API, ApiResult, handleResponse } from '../api/';
import { getErrorMessage } from './serviceMethods';

export const decisionPoolService = {
    getDecisionPoolData,
    addDecisionPoolDataObject,
    deleteDecisionPoolDataObject
};

/**
 * Get decisionPool list
 *
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
 async function getDecisionPoolData(): Promise<ApiResult> {
    try {
        const response = await API.getDecisionPoolData();
        const result = handleResponse(response);
        return result;
    } catch (error) {
        return new ApiResult(false, null, getErrorMessage(error));
    }
}

/**
 * Add decisionPool object
 *
 * @param {any} decisionPoolDataObject GUID of User
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
 async function addDecisionPoolDataObject (): Promise<ApiResult> {
    try {
        const response = await API.createDecisionPoolDataObject();
        const result = handleResponse(response);
        return result;
    } catch (error: unknown) {
        return new ApiResult(false, null, getErrorMessage(error));
    }
}

/**
 * Delete decisionPool object
 *
 * @param {any} decisionPoolDataObject GUID of User
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
 async function deleteDecisionPoolDataObject (): Promise<ApiResult> {
    try {
        const response = await API.deleteDecisionPoolDataObject();
        const result = handleResponse(response);
        return result;
    } catch (error) {
        return new ApiResult(false, null, getErrorMessage(error));
    }
}