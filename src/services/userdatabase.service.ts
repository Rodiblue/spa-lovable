import { API, ApiResult, handleResponse } from '../api/';


export const userdatabaseService = {
    getUserdatabaseForWorkspace
};

/**
 * Get Userdatabase schema info for a workspace
 *
 * @param {string} workspaceId GUID of parent project
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getUserdatabaseForWorkspace(workspaceId: string): Promise<ApiResult> {
    const response = await API.getUserdatabaseStructure(workspaceId);
    const result = handleResponse(response);
    // console.log('User-Database', result);
    return result;
}

