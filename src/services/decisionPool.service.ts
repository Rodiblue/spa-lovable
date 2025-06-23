import { API, ApiResult, handleResponse } from '../api/';
import { IDecisionPoolObject } from '../redux/reducers/decisionPool.reducer';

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
        return new ApiResult(false, null, error.message);
    }
}

/**
 * Add decisionPool object
 *
 * @param {any} decisionPoolDataObject GUID of User
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
 async function addDecisionPoolDataObject (decisionPoolDataObject: IDecisionPoolObject): Promise<ApiResult> {
    try {
        const response = await API.createDecisionPoolDataObject();
        const result = handleResponse(response);
        return result;
    } catch (error) {
        return new ApiResult(false, null, error.message);
    }
}

/**
 * Delete decisionPool object
 *
 * @param {any} decisionPoolDataObject GUID of User
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
 async function deleteDecisionPoolDataObject (decisionPoolDataObject: IDecisionPoolObject): Promise<ApiResult> {
    try {
        const response = await API.deleteDecisionPoolDataObject();
        const result = handleResponse(response);
        return result;
    } catch (error) {
        return new ApiResult(false, null, error.message);
    }
}