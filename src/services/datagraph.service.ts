import { API, ApiResult, handleResponse } from '../api/';
import { IDataGraphInstance } from '../models';

export const dataGraphService = {
    getDataGraphInstances,
    getDataGraphInstance,
    createDataGraphInstance,
    removeDataGraphInstance,
    updateDataGraphInstance
};

/**
 * Send request to get graph-instances
 * @param {string} workspaceId GUID of workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getDataGraphInstances(workspaceId: string): Promise<ApiResult> {
    const response = await API.getDataGraphInstanceList(workspaceId);
    const result = handleResponse(response);
    return result;
}

/**
 * Send request to get data-graph-instance
 * @param {string} dataGraphInstanceId GUID of data-graph-instance
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getDataGraphInstance(dataGraphInstanceId: string): Promise<ApiResult> {
    const response = await API.getDataGraphInstance(dataGraphInstanceId);
    const result = handleResponse(response);
    return result;
}

/**
 * Send request to create graph-instance
 * @param {IDataGraphInstance} dataGraphInstance  data-graph-instance-obj
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createDataGraphInstance(dataGraphInstance: IDataGraphInstance): Promise<ApiResult> {
    const response = await API.createDataGraphInstance(dataGraphInstance);
    const result = handleResponse(response);
    return result;
}

/**
 * Send request to update graph-instance
 * @param {IDataGraphInstance} dataGraphInstance  data-graph-instance-obj
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateDataGraphInstance(dataGraphInstance: IDataGraphInstance): Promise<ApiResult> {
    const response = await API.updateDataGraphInstance(dataGraphInstance);
    const result = handleResponse(response);
    return result;
}

/**
 * Send request to remove graph-instance
 * @param {string} dataGraphInstanceId  data-graph-instance-obj-id
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function removeDataGraphInstance(dataGraphInstanceId: string): Promise<ApiResult> {
    const response = await API.removeDataGraphInstance(dataGraphInstanceId);
    const result = handleResponse(response);
    return result;
}