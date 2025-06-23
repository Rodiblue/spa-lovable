import { solutionService } from '../../services/index';
import { solutionConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { projectActions } from '.';
import { Workspace } from '../../models';
import { _t } from '../../localization';


export const solutionActions = {
    getSolutions,
    createWorkspaceFromSolution
};


/**
 * @param {boolean} showMessage Whether to show alert/message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function getSolutions(showMessage: boolean = true, refreshDependent: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getSolutionsRequested());

        const response = await solutionService.getSolutions();
        if (!response.success) {
            dispatch(getSolutionsFailed(response.errors));
        } else {
            const solutionsJson = response.data;
            let solutions: Workspace[] = [];
            for (let solutionObj of solutionsJson) {
                let solution = (new Workspace()).fromJsonObj(solutionObj);
                solutions.push(solution);
            }

            dispatch(getSolutionsSuccess(solutions));

            if (showMessage) {
                dispatch(alertActions.show(_t('loaded', _t('solutions')), alertConstants.SUCCESS));
            }
        }
    };
}

function getSolutionsRequested() {
    return { type: solutionConstants.LOAD_SOLUTIONS_REQUEST };
}
function getSolutionsFailed(errors: string | string[] | undefined) {
    return { type: solutionConstants.LOAD_SOLUTIONS_FAILURE, errors };
}
function getSolutionsSuccess(solutions: any) {
    return { type: solutionConstants.LOAD_SOLUTIONS_SUCCESS, solutions };
}


/**
 *
 * @param {string} userId GUID of User
 * @param {string} solutionId GUID of Solution
 * @param {string} projectId GUID of Project
 * @param {string} name New project name
 * @param {string} description New Project description
 * @returns {Function} Async action func
 */
function createWorkspaceFromSolution(userId: string, solutionId: string, projectId: string, name: string, description: string): Function {
    return async (dispatch: Function, getState: any) => {

        // create unique name, #568
        const { appData } = getState();
        let wsFromTemplateCount = 0;
        appData.selectedProject?.workspaces.forEach((ws: Workspace) => {
            if (ws.name.indexOf(name) > -1) {
                wsFromTemplateCount++;
            }
        });
        name = `${name} ${wsFromTemplateCount + 1}`;

        dispatch(createWorkspaceFromSolutionRequested(solutionId, projectId, name, description));
        const response = await solutionService.createWorkspaceFromSolution(solutionId, projectId, name, description);

        if (!response.success) {
            dispatch(createWorkspaceFromSolutionFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
            dispatch(alertActions.show(response.getErrorString(), alertConstants.ERROR));
        } else {
            const workspace = response.data;

            dispatch(createWorkspaceFromSolutionSuccess(workspace));
            dispatch(projectActions.getProjectList(userId, false, true));
            dispatch(alertActions.show(_t('added', _t('workspace')), alertConstants.SUCCESS));
        }
    };

    function createWorkspaceFromSolutionRequested(solutionId: string, projectId: string, name: string, description: string) {
        return { type: solutionConstants.CREATE_WORKSPACEFROMSOLUTION_REQUEST, userId, name, description };
    }
    function createWorkspaceFromSolutionFailed(errors: string | string[] | undefined) {
        return { type: solutionConstants.CREATE_WORKSPACEFROMSOLUTION_FAILURE, errors };
    }
    function createWorkspaceFromSolutionSuccess(workspace: any) {
        return { type: solutionConstants.CREATE_WORKSPACEFROMSOLUTION_SUCCESS, workspace };
    }
}


