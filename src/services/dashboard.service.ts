import { API, ApiResult, handleResponse } from '../api/';
import { getErrorMessage } from './serviceMethods';

export const dashboardService = {
    getDashboardList,
    createNewDashboard,
    deleteDashboard
};

/**
 * Get dashboard list for a user
 *
 * @param {string} workspaceId GUID of Workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getDashboardList(workspaceId: string): Promise<ApiResult> {
    try {
        const response = await API.getDashboardList(workspaceId);
        const result = handleResponse(response);
        return result;
    } catch (error) {
        return new ApiResult(false, null, getErrorMessage(error));
    }
}

/**
 * Create a new dashboard
 *
 * @param {string} workspaceId GUID of Workspace
 * @param {string} name New dashboard name
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createNewDashboard(workspaceId: string, functionId: string, name: string): Promise<ApiResult> {
    const response = await API.createDashboard(workspaceId, functionId, name);
    const result = handleResponse(response);
    return result;
}

/**
 * Delete a dashboard
 *
 * @param {string} workspaceId The GUID of the workspace
 * @param {string} id GUID of dashboard
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function deleteDashboard(workspaceId: string, id: string): Promise<ApiResult> {
    const response = await API.deleteDashboard(workspaceId, id);
    const result = handleResponse(response);
    return result;
}
