import { workspaceService } from '../../services/index';
import { workspaceConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { IProject, IWorkspace } from '../../models';
import { _t } from '../../localization';
import { projectActions } from './project.action';
import { mappingActions } from './mapping.action';
import { store } from '../store';
import { csFunctionActions } from './csFunction.action';
import { solutionActions, userdatabaseActions } from '.';
import { dashboardActions } from './dashboard.action';
import { deepEqual } from '../../utils/deepequal';

export const workspaceActions = {
    selectWorkspace,
    refreshSelectedWorkspace,
    createWorkspace,
    createDataPipeline,
    cloneWorkspaceTemplate,
    updateWorkspace,
    deleteWorkspace
};


/**
 * @param {IProject} project Project object
 * @param {IWorkspace} workspace Workspace object
 * @returns {object} Action object
 */
function selectWorkspace(project: IProject, workspace: IWorkspace): Function {
    return (dispatch: Function) => {
        // project = selectedProject
        // check consistency: project.id must be equal to workspace.projectId
        if (!project || project.id !== workspace.projectId) {
            dispatch({ type: workspaceConstants.SELECT_WORKSPACE_FAILURE, error: 'Selected project and workspace not consistent!' });
            return;
        }
        dispatch({ type: workspaceConstants.SELECT_WORKSPACE, workspace });
        dispatch(refreshDependentData(workspace));
    };
}



function refreshSelectedWorkspace(userId: string, selectedProject: IProject, selectedWorkspace: IWorkspace): Function {
    return async (dispatch: Function) => {
        //
        dispatch(getWorkspaceRequested(selectedWorkspace.id));

        const response = await workspaceService.getWorkspace(selectedWorkspace.id);

        if (!response.success) {
            dispatch(getWorkspaceFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            const workspace = response.data;

            // compare with selectedWorkspace
            // difference -> reload project list
            // no difference -> do nothing
            if (!deepEqual(workspace, selectWorkspace)) {
                dispatch(projectActions.getProjectList(userId, false, true));
            }
            dispatch(getWorkspaceSuccess(workspace));
        }
    };

    function getWorkspaceRequested(workspaceId: string) {
        return { type: workspaceConstants.GET_WORKSPACE_REQUEST, workspaceId };
    }
    function getWorkspaceFailed(errors: string | string[] | undefined) {
        return { type: workspaceConstants.GET_WORKSPACE_FAILURE, errors };
    }
    function getWorkspaceSuccess(workspace: any) {
        return { type: workspaceConstants.GET_WORKSPACE_SUCCESS, workspace };
    }
}


/**
 *
 * @param {string} userId User GUID
 * @param {string} projectId Project GUID
 * @param {string} name Name of new workspace
 * @param {string} description Description of new workspace
 * @returns {Function} Async action func
 */
function createDataPipeline(userId: string, projectId: string, name: string, description: string): Function {
    return async (dispatch: Function) => {
        //
        dispatch(createWorkspaceRequested(projectId, name, description));

        const response = await workspaceService.createDataPipeline(projectId, name, description);

        if (!response.success) {
            dispatch(createWorkspaceFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            const workspace = response.data;

            dispatch(createWorkspaceSuccess(workspace));
            dispatch(projectActions.getProjectList(userId, false, true));
            dispatch(alertActions.show(_t('added', _t('workspace')), alertConstants.SUCCESS));
        }
    };

    function createWorkspaceRequested(projectId: string, name: string, description: string) {
        return { type: workspaceConstants.CREATE_WORKSPACE_REQUEST, projectId, name, description };
    }
    function createWorkspaceFailed(errors: string | string[] | undefined) {
        return { type: workspaceConstants.CREATE_WORKSPACE_FAILURE, errors };
    }
    function createWorkspaceSuccess(workspace: any) {
        return { type: workspaceConstants.CREATE_WORKSPACE_SUCCESS, workspace };
    }
}


/**
 *
 * @param {string} userId User GUID
 * @param {string} projectId Project GUID
 * @param {string} name Name of new workspace
 * @param {string} description Description of new workspace
 * @returns {Function} Async action func
 */
function createWorkspace(userId: string, projectId: string, name: string, description: string): Function {
    return async (dispatch: Function) => {
        //
        dispatch(createWorkspaceRequested(projectId, name, description));

        const response = await workspaceService.createWorkspace(projectId, name, description);

        if (!response.success) {
            dispatch(createWorkspaceFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            const workspace = response.data;

            dispatch(createWorkspaceSuccess(workspace));
            dispatch(projectActions.getProjectList(userId, false, true));
            dispatch(alertActions.show(_t('added', _t('workspace')), alertConstants.SUCCESS));
        }
    };

    function createWorkspaceRequested(projectId: string, name: string, description: string) {
        return { type: workspaceConstants.CREATE_WORKSPACE_REQUEST, projectId, name, description };
    }
    function createWorkspaceFailed(errors: string | string[] | undefined) {
        return { type: workspaceConstants.CREATE_WORKSPACE_FAILURE, errors };
    }
    function createWorkspaceSuccess(workspace: any) {
        return { type: workspaceConstants.CREATE_WORKSPACE_SUCCESS, workspace };
    }
}

/**
 *
 * @param {string} userId User GUID
 * @param {string} workspaceId Workspace GUID from clonebale Workspace
 * @param {string} name Name of cloned Workspace
 * @returns {Function} Async action func
 */
function cloneWorkspaceTemplate(userId: string, workspaceId: string, name: string): Function {
    return async (dispatch: Function) => {
        //
        dispatch(cloneWorkspaceTemplateRequested(workspaceId));

        const response = await workspaceService.cloneWorkspaceTemplate(workspaceId, name);

        if (!response.success) {
            dispatch(cloneWorkspaceTemplateFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            const workspace = response.data;

            dispatch(cloneWorkspaceTemplateSuccess(workspace));
            dispatch(projectActions.getProjectList(userId, false, true));
            dispatch(alertActions.show(_t('added', _t('workspace')), alertConstants.SUCCESS));
        }
    };

    function cloneWorkspaceTemplateRequested(workspaceId: string) {
        return { type: workspaceConstants.CLONE_WORKSPACETEMPLATE_REQUEST, workspaceId };
    }
    function cloneWorkspaceTemplateFailed(errors: string | string[] | undefined) {
        return { type: workspaceConstants.CLONE_WORKSPACETEMPLATE_FAILURE, errors };
    }
    function cloneWorkspaceTemplateSuccess(workspace: any) {
        return { type: workspaceConstants.CLONE_WORKSPACETEMPLATE_SUCCESS, workspace };
    }
}


/**
 * @param {string} userId User GUID
 * @param {string} workspaceId Workspace GUID
 * @param {string} projectId Project GUID
 * @param {string} name Name of new workspace
 * @param {string} description Description of new workspace
 * @param {boolean} isSolution Solution Flag
 * @returns {Function} Async action func
 */
function updateWorkspace(userId: string, workspaceId: string, projectId: string, name: string, description: string, isSolution: boolean): Function {
    return async (dispatch: Function) => {
        //
        dispatch(updateWorkspaceRequested(workspaceId, projectId, name, description, isSolution));

        const response = await workspaceService.updateWorkspace(workspaceId, projectId, name, description, isSolution);

        if (!response.success) {
            dispatch(updateWorkspaceFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            dispatch(updateWorkspaceSuccess());
            dispatch(projectActions.getProjectList(userId, false, true));
            dispatch(solutionActions.getSolutions(false));
            dispatch(alertActions.show(_t('saved', _t('workspace')), alertConstants.SUCCESS));
        }
    };

    function updateWorkspaceRequested(workspaceId: string, projectId: string, name: string, description: string, isSolution: boolean) {
        return { type: workspaceConstants.UPDATE_WORKSPACE_REQUEST, workspaceId, projectId, name, description, isSolution };
    }
    function updateWorkspaceFailed(errors: string | string[] | undefined) {
        return { type: workspaceConstants.UPDATE_WORKSPACE_FAILURE, errors };
    }
    function updateWorkspaceSuccess() {
        return { type: workspaceConstants.UPDATE_WORKSPACE_SUCCESS };
    }
}


/**
 * @param {string} userId GUID of User
 * @param {string} workspaceId GUID of Workspace
 * @returns {Function} Async action func
 */
function deleteWorkspace(userId: string, workspaceId: string): Function {
    return async (dispatch: Function) => {
        dispatch(deleteWorkspaceRequested(workspaceId));

        const response = await workspaceService.deleteWorkspace(workspaceId);
        if (!response.success) {
            dispatch(deleteWorkspaceFailed(response.errors));
        } else {
            dispatch(deleteWorkspaceSuccess(workspaceId));
            dispatch(projectActions.getProjectList(userId, false, true));
            dispatch(solutionActions.getSolutions(false));
            dispatch(alertActions.show(_t('deleted', _t('workspace')), alertConstants.SUCCESS));
        }
    };


    function deleteWorkspaceRequested(id: string) {
        return { type: workspaceConstants.DELETE_WORKSPACE_REQUEST, id };
    }
    function deleteWorkspaceFailed(errors: string | string[] | undefined) {
        return { type: workspaceConstants.DELETE_WORKSPACE_FAILURE, errors };
    }
    function deleteWorkspaceSuccess(id: string) {
        return { type: workspaceConstants.DELETE_WORKSPACE_SUCCESS, id };
    }
}


/**
 * Refresh workspace dependent data
 *
 * @param {IWorkspace} workspace IWorkspace
 * @returns {Function} action func
 */
function refreshDependentData(workspace: IWorkspace): Function {

    return (dispatch: Function) => {
        const { selectedProject, selectedWorkspace } = store.getState().appData || undefined;

        if (selectedProject && selectedWorkspace && selectedWorkspace.id === workspace.id) {
            dispatch(mappingActions.initializeMapping(workspace.id));
            if (workspace.hasDataServiceDB()) {
                dispatch(csFunctionActions.getCsFunctionList(workspace.id, false, true));
                dispatch(dashboardActions.getDashboardList(workspace.id, false, false));
                dispatch(userdatabaseActions.getUserdatabaseForWorkspace(workspace.id));
                dispatch(mappingActions.getWorkspaceMapping(workspace.id, false));
            }
        }
    };
}
