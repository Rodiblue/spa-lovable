import { API, ApiResult, handleResponse } from '../api/';
import { getErrorMessage } from './serviceMethods';

export const metaModelService = {
    getPublicMetaModels,
    getPrivateMetaModels,
    getPrivateMetaModel,
    createPrivateMetaModel,
    updatePrivateMetaModel,
    deletePrivateMetaModel
};

/**
 * Get list of public meta-models
 *
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getPublicMetaModels(): Promise<ApiResult> {
    try {
        const response = await API.getPublicMetaModels();
        const result = handleResponse(response);
        return result;
    } catch (error) {
        return new ApiResult(false, null, getErrorMessage(error));
    }
}

/**
 * Get list of private meta-models belonging to users
 *
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getPrivateMetaModels(): Promise<ApiResult> {
    try {
        const response = await API.getPrivateMetaModels();
        const result = handleResponse(response);
        return result;
    } catch (error) {
        return new ApiResult(false, null, getErrorMessage(error));
    }
}

/**
 * Get meta model by guid
 *
 * @param {string} id GUID of model
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getPrivateMetaModel(id: string): Promise<ApiResult> {
    const response = await API.getPrivateMetaModel(id);
    const result = handleResponse(response);
    return result;
}

/**
 * Create new private metamodel
 *
 * @param {any} model dto of model
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createPrivateMetaModel(model: any): Promise<ApiResult> {
    const response = await API.createPrivateMetaModel(model);
    const result = handleResponse(response);
    return result;
}

/**
 * Update private metamodel
 *
 * @param {any} model dto of model
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updatePrivateMetaModel(model: any): Promise<ApiResult> {
    const response = await API.updatePrivateMetaModel(model);
    const result = handleResponse(response);
    return result;
}

/**
 * Delete a private metamodel by id
 *
 * @param {string} id GUID of model
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function deletePrivateMetaModel(id: string): Promise<ApiResult> {
    const response = await API.deletePrivateMetaModel(id);
    const result = handleResponse(response);
    return result;
}
