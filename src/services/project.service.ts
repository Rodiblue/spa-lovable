import { API, ApiResult, handleResponse } from '../api/';
import { getErrorMessage } from './serviceMethods';

export const projectService = {
    getProjectList,
    createNewProject,
    updateProject,
    deleteProject
};

/**
 * Get project list for a user
 *
 * @param {string} userId GUID of User
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getProjectList(userId: string): Promise<ApiResult> {
    try {
        const response = await API.getProjectList(userId);
        const result = handleResponse(response);
        return result;
    } catch (error: unknown) {
        return new ApiResult(false, null, getErrorMessage(error));
    }
}

/**
 * Create a new project
 *
 * @param {string} userId GUID of User
 * @param {string} name New project name
 * @param {string} description New project description
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function createNewProject(userId: string, name: string, description: string): Promise<ApiResult> {
    const response = await API.createProject(userId, name, description);
    const result = handleResponse(response);
    return result;
}


/**
 * Update a project
 * @param {string} userId GUID of User
 * @param {string} projectId GUID of Project
 * @param {string} name New project name
 * @param {string} description New project description
 * @param {bool} starred If project is a user favourite
 * @param {string} imageData New project description
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateProject(userId: string, projectId: string, name: string, description: string, starred: boolean, imageData: string): Promise<ApiResult> {
    const response = await API.updateProject({ id: projectId, userId, name, description, starred, imageData });
    const result = handleResponse(response);
    return result;
}


/**
 * Delete a project
 *
 * @param {string} id GUID of project
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function deleteProject(id: string): Promise<ApiResult> {
    const response = await API.deleteProject(id);
    const result = handleResponse(response);
    return result;
}
