import { API, ApiResult, handleResponse } from '../api/';

export const modelService = {
    createModel,
    updateModel
    // deleteModel
};


/**
 * Create a new workspace
 * @param {string} workspaceId GUID of parent workspac
 * @param {string} name New model name
 * @param {string} jsonData CSModel serialized to JSON string
 * @param {string} publicModelId GUID of public model
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createModel(workspaceId: string, name: string, jsonData: string, publicModelId: string): Promise<ApiResult> {
    let dto: any;
    if (publicModelId === '') {
        dto = { workspaceId, name, jsonData };
    } else {
        dto = { workspaceId, name, jsonData, publicModelId };
    }
    const response = await API.createModel(dto);
    const result = handleResponse(response);
    return result;
}

/**
 * Update model for a workspace
 *
 * @param {string} id GUID of model
 * @param {string} workspaceId GUID of workspace
 * @param {string} name The model name
 * @param {boolean} isFinal New model description
 * @param {string} jsonData Serialized model as JSON string
 * @param {string} publicModelId Public model id, if applicable
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateModel(id: string, workspaceId: string, name: string, isFinal: boolean, jsonData: string, publicModelId: string): Promise<ApiResult> {
    let dto: any;
    if (publicModelId === '') {
        dto = { id, workspaceId, name, isFinal, jsonData };
    } else {
        dto = { id, workspaceId, name, isFinal, jsonData, publicModelId };
    }
    const response = await API.updateModel(dto);
    const result = handleResponse(response);
    return result;
}
