import { API, ApiResult, handleResponse } from '../api/';
import ICsFunctionCall from './../models/csFunctionCall';
import ICsFunctionParameter, { CsFunctionParameter } from '../models/csFunctionParameter';
import { getErrorMessage } from './serviceMethods';
import ICommonFunctionCall from '../models/templateFunctionCall';

export const csFunctionService = {
    getCsFunctionList,
    getFunctionScript,
    getFunctionCaterories,
    getFunctionParameterTypes,
    callFunction,
    callTemplateFunction,
    createCsFunction,
    updateCsFunctionScript,
    updateFunctionDict,
    deleteUserCsFunction,
    startFunctionWorkflow,
    getFunctionWorkflowStatus
};


/**
 * Get function list
 *
 * @param {string} workspaceId GUID of workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getCsFunctionList(workspaceId: string): Promise<ApiResult> {
    try {
        const response = await API.getWorkspaceFunctionList(workspaceId);
        console.log(response);
        const result = handleResponse(response);
        return result;
    } catch (error: unknown) {
        return new ApiResult(false, null, getErrorMessage(error));
    }
}

/**
 * Get function script by function id
 *
 * @param {string} functionId GUID of workspace
 * @param {boolean} isBase64 GUID of workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getFunctionScript(functionId: string, isBase64: boolean): Promise<ApiResult> {
    const response = await API.getFunctionScript(functionId, isBase64);
    const result = handleResponse(response);
    return result;
}

/**
 * Get function categories
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getFunctionCaterories(): Promise<ApiResult> {
    const response = await API.getFunctionCaterories();
    const result = handleResponse(response);
    return result;
}

/**
 * Get function parameter types
 *
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getFunctionParameterTypes(): Promise<ApiResult> {
    const response = await API.getFunctionParameterTypes();
    const result = handleResponse(response);
    return result;
}

/**
 * Call function
 *
 * @param {string} functionId functionId
 * @param {string} userId UserId
 * @param {string} workspaceId workspaceId
 * @param {ICsFunctionParameter[]} parameters parameter
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function callFunction(functionId: string, functioCategory: number, userId: string, workspaceId: string, parameters: ICsFunctionParameter[]): Promise<ApiResult> {
    let funcParams: any = {};
    parameters.forEach(param => {
        funcParams[param.parameterName] = CsFunctionParameter.getCastValue(param.defaultValue, param.csFunctionParameterTypeType);
    });


    let functionCallDTO: ICsFunctionCall = {
        function_id: functionId,
        function_category: functioCategory,
        user_id: userId,
        workspace_id: workspaceId,
        function_parameters: funcParams
    };

    const response = await API.callFunction(functionCallDTO);
    const result = handleResponse(response);
    return result;
}

/**
 * Call common function
 *
 * @param {string} userId UserId
 * @param {string} workspaceId workspaceId
 * @param {ICsFunctionParameter[]} parameters parameter
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function callTemplateFunction(functioCategory: number, userId: string, workspaceId: string, parameters: ICsFunctionParameter[]): Promise<ApiResult> {
    let funcParams: any = {};
    parameters.forEach(param => {
        funcParams[param.parameterName] = CsFunctionParameter.getCastValue(param.defaultValue, param.csFunctionParameterTypeType);
    });


    let functionCallDTO: ICommonFunctionCall = {
        function_category: functioCategory,
        user_id: userId,
        workspace_id: workspaceId,
        function_parameters: funcParams
    };

    let response = null;
    console.log(functioCategory);
    switch (functioCategory) {
        case 18:
            response = await API.callProductOverviewFunction(functionCallDTO);
            break;
        case 19:
            response = await API.callProductRelationNetworkFunction(functionCallDTO);
            break;
        case 20:
            response = await API.callEntitySheetsFunction(functionCallDTO);
            break;
    }
    const result = handleResponse(response);
    return result;
}

/**
 * Create function
 *
 * @param {any} functionDTO FunctionDTO
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createCsFunction(functionDTO: any): Promise<ApiResult> {
    const response = await API.createFunction(functionDTO);
    console.log(response)
    // const response = await API.createCsFunction(functionCallDTO);
    const result = handleResponse(response);
    return result;
}

/**
 * Update function
 *
 * @param {string} functionId FunctionId
 * @param {string} functionScript Function Script
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateCsFunctionScript(functionId: string, functionScript: string): Promise<ApiResult> {
    const response = await API.updateFunction(functionId, functionScript);
    const result = handleResponse(response);
    return result;
}

/**
 * Update function dictionary
 *
 * @param {string} functionId FunctionId
 * @param {any} dict Function dictionary
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateFunctionDict(functionId: string, dict: any): Promise<ApiResult> {
    const response = await API.updateFunctionDict(functionId, dict);
    const result = handleResponse(response);
    return result;
}

/**
 * Delete custom function by Id
 *
 * @param {string} functionId FunctionId
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function deleteUserCsFunction(functionId: string): Promise<ApiResult> {
    const response = await API.deleteUserFunction(functionId);
    const result = handleResponse(response);
    return result;
}

/**
 * Start all functions of workspace as workflow
 *
 * @param {string} workspaceId Workspace Id
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function startFunctionWorkflow(workspaceId: string): Promise<ApiResult> {
    const response = await API.startFunctionWorkflow(workspaceId);
    const result = handleResponse(response);
    return result;
}

/**
 * Get status of function workflow
 *
 * @param {string} workspaceId Workspace Id
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getFunctionWorkflowStatus(workspaceId: string): Promise<ApiResult> {
    const response = await API.getFunctionWorkflowStatus(workspaceId);
    const result = handleResponse(response);
    return result;
}