import { API, ApiResult, handleResponse } from '../api/';

export const csTaskService = {
    getTaskInfo,
    getCsTaskList,
    callEncode,
    callDecode
};

/**
 * Get task info by correlation id
 *
 * @param {string} correlationId FunctionId
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getTaskInfo(correlationId: string): Promise<ApiResult> {
    const response = await API.getTaskInfo(correlationId);
    const result = handleResponse(response);
    return result;
}

/**
 * Get task list
 *
 * @param {any} data FunctionId
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getCsTaskList(data: any): Promise<ApiResult> {
    const response = await API.getCsTaskList(data);
    const result = handleResponse(response);
    return result;
}

/**
 * Encode base64
 *
 * @param {any} data FunctionId
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function callEncode(data: any): Promise<ApiResult> {
    const response = await API.callEncode(data);
    const result = handleResponse(response);
    return result;
}

/**
 * Decode base64
 *
 * @param {any} data FunctionId
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function callDecode(data: any): Promise<ApiResult> {
    const response = await API.callDecode(data);
    const result = handleResponse(response);
    return result;
}
