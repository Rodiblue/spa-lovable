import { projectService } from '../../services/index';
import { projectConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { IProject, IWorkspace, Project } from '../../models';
import { _t } from '../../localization';
import { store } from './../store';
import { workspaceActions } from '.';
import { fileManagerActions } from '.';
import { dataActions } from '.';
import { deepEqual } from '../../utils/deepequal';
export const projectActions = {
    getProjectList,
    createNewProject,
    updateProject,
    selectProject,
    deleteProject
};

/**
 * @param {string} userId GUID of User
 * @param {boolean} showMessage Whether to show alert/message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function getProjectList(userId: string, showMessage: boolean = true, refreshDependent: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getProjectListRequested(userId));

        const response = await projectService.getProjectList(userId);
        if (!response.success) {
            dispatch(getProjectListFailed(response.errors));
        } else {
            const projectsJson = response.data;
            let projects: Project[] = [];
            for (let projectObj of projectsJson) {
                let project = (new Project()).fromJsonObj(projectObj);
                projects.push(project);
            }

            dispatch(getProjectListSuccess(projects));

            if (showMessage) {
                dispatch(alertActions.show(_t('loaded', _t('project_list')), alertConstants.SUCCESS));
            }

            if (refreshDependent) {
                dispatch(refreshDependentDataListUpdate(projects));
            }
        }
    };

    function getProjectListRequested(userId: string) {
        return { type: projectConstants.LOAD_PROJECTS_REQUEST, userId };
    }
    function getProjectListFailed(errors: string | string[] | undefined) {
        return { type: projectConstants.LOAD_PROJECTS_FAILURE, errors };
    }
    function getProjectListSuccess(projects: any) {
        return { type: projectConstants.LOAD_PROJECTS_SUCCESS, projects };
    }
}

/**
 *
 * @param {string} userId GUID of User
 * @param {string} name New project name
 * @param {string} description New Project description
 * @returns {Function} Async action func
 */
function createNewProject(userId: string, name: string, description: string): Function {
    return async (dispatch: Function) => {
        //
        dispatch(createNewProjectRequested(userId, name, description));

        const response = await projectService.createNewProject(userId, name, description);

        if (!response.success) {
            dispatch(createNewProjectFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            const projectJson = response.data;
            let project = (new Project()).fromJsonObj(projectJson);

            dispatch(createNewProjectSuccess(project));
            dispatch(getProjectList(userId, false));
            dispatch(alertActions.show(_t('added', _t('project')), alertConstants.SUCCESS));
        }
    };

    function createNewProjectRequested(userId: string, name: string, description: string) {
        return { type: projectConstants.CREATE_PROJECT_REQUEST, userId, name, description };
    }
    function createNewProjectFailed(errors: string | string[] | undefined) {
        return { type: projectConstants.CREATE_PROJECT_FAILURE, errors };
    }
    function createNewProjectSuccess(project: any) {
        return { type: projectConstants.CREATE_PROJECT_SUCCESS, project };
    }
}


/*
 * @param {string} userId GUID of User
 * @param {string} projectId GUID of Project
 * @param {string} name New project name
 * @param {string} description New Project description
 * @param {boolean} starred If project is a user favourite
 * @returns {Function} Async action func
 */
function updateProject(userId: string, projectId: string, name: string, description: string, starred: boolean, imageData: string): Function {
    return async (dispatch: Function) => {
        //
        dispatch(updateProjectRequested(userId, projectId, name, description, starred, imageData));

        const response = await projectService.updateProject(userId, projectId, name, description, starred, imageData);

        if (!response.success) {
            dispatch(updateProjectFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            dispatch(updateProjectSuccess());
            dispatch(getProjectList(userId, false));
            dispatch(alertActions.show(_t('saved', _t('project')), alertConstants.SUCCESS));
        }
    };

    function updateProjectRequested(userId: string, projectId: string, name: string, description: string, starred: boolean, imageData: string) {
        return { type: projectConstants.UPDATE_PROJECT_REQUEST, userId, projectId, name, description, starred, imageData };
    }
    function updateProjectFailed(errors: string | string[] | undefined) {
        return { type: projectConstants.UPDATE_PROJECT_FAILURE, errors };
    }
    function updateProjectSuccess() {
        return { type: projectConstants.UPDATE_PROJECT_SUCCESS };
    }
}



/**
 *
 * @param {IProject} project Project object
 * @returns {object} Action object
 */
function selectProject(project: IProject): any {
    return (dispatch: Function) => {
        dispatch({ type: projectConstants.SELECT_PROJECT, project });
        dispatch(refreshDependentData(project));
    };

}


/**
 * Refresh dependent data for IProject
 *
 * @param {IProject} project IProject
 * @returns {Function} action func
 */
function refreshDependentData(project: IProject): Function {
    return (dispatch: Function) => {
        dispatch(fileManagerActions.loadFilesAsync(project.id, false));
        dispatch(dataActions.getAllConnectorData(project.id));
    };
}


/**
 * Refresh appData from IProject list
 *
 * @param {IProject[]} projects IProject list
 * @returns {Function} action func
 */
function refreshDependentDataListUpdate(projects: IProject[]): Function {

    return (dispatch: Function) => {
        const { selectedProject, selectedWorkspace } = store.getState().appData || undefined;

        if (selectedProject) {
            const newSelectedProject = projects.find(project => project.id === selectedProject.id);
            if (newSelectedProject && !deepEqual(selectedProject, newSelectedProject)) {
                dispatch(selectProject(newSelectedProject));
            }
            if (newSelectedProject && selectedWorkspace) {
                const newSelectedWorkspace = newSelectedProject.workspaces.find((ws: IWorkspace) => ws.id === selectedWorkspace.id);
                if (newSelectedProject && newSelectedWorkspace && !deepEqual(selectedWorkspace, newSelectedWorkspace)) {
                    dispatch(workspaceActions.selectWorkspace(newSelectedProject, newSelectedWorkspace));
                }
            }
        }
    };
}


/**
 *
 * @param {string} id GUID of Project
 * @returns {Function} Async action func
 */
function deleteProject(id: string): Function {
    return async (dispatch: Function) => {
        dispatch(deleteProjectRequested(id));

        const response = await projectService.deleteProject(id);
        if (!response.success) {
            dispatch(deleteProjectFailed(response.errors));
        } else {
            dispatch(deleteProjectSuccess(id));
            dispatch(alertActions.show(_t('deleted', _t('project')), alertConstants.SUCCESS));
        }
    };


    function deleteProjectRequested(id: string) {
        return { type: projectConstants.DELETE_PROJECT_REQUEST, id };
    }
    function deleteProjectFailed(errors: string | string[] | undefined) {
        return { type: projectConstants.DELETE_PROJECT_FAILURE, errors };
    }
    function deleteProjectSuccess(id: string) {
        return { type: projectConstants.DELETE_PROJECT_SUCCESS, id };
    }
}

