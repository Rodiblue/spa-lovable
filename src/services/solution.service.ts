import { API, ApiResult, handleResponse } from '../api/';

export const solutionService = {
    createWorkspaceFromSolution,
    getSolutions
};

/**
 * Create a new workspace from solution
 *
 * @param {string} solutionId GUID of solution
 * @param {string} projectId GUID of project
 * @param {string} name New workspace name
 * @param {string} description New workspace description
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createWorkspaceFromSolution(solutionId: string, projectId: string, name: string, description: string): Promise<ApiResult> {
    const response = await API.createWorkspaceFromSolution(solutionId, projectId, name, description);
    const result = handleResponse(response);
    return result;
}

/**
 * Get solutions
 *
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getSolutions(): Promise<ApiResult> {
    const response = await API.getSolutions();
    const result = handleResponse(response);
    return result;
}


