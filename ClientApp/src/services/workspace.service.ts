import { API, ApiResult, handleResponse } from '../api/';

export const workspaceService = {
    createDataPipeline,
    createWorkspace,
    cloneWorkspaceTemplate,
    getWorkspace,
    updateWorkspace,
    deleteWorkspace
};

/**
 * Create a new data-pipeline
 *
 * @param {string} projectId GUID of parent project
 * @param {string} name New data-pipeline name
 * @param {string} description New data-pipeline description
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createDataPipeline(projectId: string, name: string, description: string): Promise<ApiResult> {
    const response = await API.createDataPipeline(projectId, name, description, true, true);
    const result = handleResponse(response);
    return result;
}

/**
 * Create a new analysis
 *
 * @param {string} projectId GUID of parent project
 * @param {string} name New analysis name
 * @param {string} description New analysis description
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createWorkspace(projectId: string, name: string, description: string): Promise<ApiResult> {
    const response = await API.createWorkspace(projectId, name, description);
    const result = handleResponse(response);
    return result;
}

/**
 * Clone a new workspace
 *
 * @param {string} workspaceId GUID of cloneble workspace
 * @param {string} name Name of cloned Workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function cloneWorkspaceTemplate(workspaceId: string, name: string): Promise<ApiResult> {
    const response = await API.cloneWorkspaceTemplate(workspaceId, name);
    const result = handleResponse(response);
    return result;
}

/**
 * Get a workspace
 *
 * @param {string} workspaceId GUID of workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getWorkspace(workspaceId: string): Promise<ApiResult> {
    const response = await API.getWorkspace(workspaceId);
    const result = handleResponse(response);
    return result;
}

/**
 * Update a new workspace
 *
 * @param {string} workspaceId GUID of workspace
 * @param {string} projectId GUID of parent project
 * @param {string} name New workspace name
 * @param {string} description New workspace description
 * @param {boolean} isSolution Solution Flag
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateWorkspace(workspaceId: string, projectId: string, name: string, description: string, isSolution: boolean): Promise<ApiResult> {
    const response = await API.updateWorkspace({ id: workspaceId, projectId, name, description, isSolution });
    const result = handleResponse(response);
    return result;
}


/**
 * Delete a workspace
 *
 * @param {string} id GUID of workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function deleteWorkspace(id: string): Promise<ApiResult> {
    const response = await API.deleteWorkspace(id);
    const result = handleResponse(response);
    return result;
}
