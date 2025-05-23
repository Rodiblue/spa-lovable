import { modelConstants, projectConstants, solutionConstants, workspaceConstants } from './../actions/constants.action';
import { IProject, IWorkspace, IModel } from '../../models';
import { CSModel } from '../../models/modeller';

interface IProjectState {
    projects: IProject[];
    solutions: IWorkspace[];
    selectedProject: IProject | undefined;
    selectedWorkspace: IWorkspace | undefined;
    selectedModel: IModel | undefined;
    editableModel: CSModel | undefined;
    workspaceModels: IModel[] | undefined;
    errors: string | string[] | undefined;
}


const initialState: IProjectState = {
    projects: [],
    solutions: [],
    selectedProject: undefined,
    selectedWorkspace: undefined,
    selectedModel: undefined,
    editableModel: undefined,
    workspaceModels: undefined,
    errors: undefined
};


// Werte im State ändern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function projects(state = initialState, action: any) {

    switch (action.type) {

        // LOAD
        case solutionConstants.LOAD_SOLUTIONS_REQUEST:
            return state;
        case solutionConstants.LOAD_SOLUTIONS_SUCCESS:
            return { ...state, solutions: action.solutions };
        case solutionConstants.LOAD_SOLUTIONS_FAILURE:
            return { ...state, errors: action.errors };
        // CREATE
        case solutionConstants.CREATE_WORKSPACEFROMSOLUTION_REQUEST:
            return state;
        case solutionConstants.CREATE_WORKSPACEFROMSOLUTION_SUCCESS:
            return state;
        case solutionConstants.CREATE_WORKSPACEFROMSOLUTION_FAILURE:
            return { ...state, errors: action.errors };



        // LOAD
        case projectConstants.LOAD_PROJECTS_REQUEST:
            return state;
        case projectConstants.LOAD_PROJECTS_SUCCESS:
            return { ...state, projects: action.projects };
        case projectConstants.LOAD_PROJECTS_FAILURE:
            return { ...state, errors: action.errors };
        // CREATE
        case projectConstants.CREATE_PROJECT_REQUEST:
        case projectConstants.UPDATE_PROJECT_REQUEST:
            return state;
        case projectConstants.CREATE_PROJECT_SUCCESS:
        case projectConstants.UPDATE_PROJECT_SUCCESS:
            return state;
        case projectConstants.CREATE_PROJECT_FAILURE:
        case projectConstants.UPDATE_PROJECT_FAILURE:
            return { ...state, errors: action.errors };
        // SELECT
        case projectConstants.SELECT_PROJECT:
            return { ...state, selectedProject: action.project, selectedWorkspace: undefined, selectedModel: undefined, editableModel: undefined };
        // DELETE
        case projectConstants.DELETE_PROJECT_REQUEST:
            return state;
        case projectConstants.DELETE_PROJECT_SUCCESS:
            let newState = { ...state };
            // deleted project = selected project -> remove selected project
            if (state.selectedProject && state.selectedProject.id === action.id) {
                newState.selectedProject = undefined;
                newState.selectedWorkspace = undefined;
                newState.selectedModel = undefined;
                newState.editableModel = undefined;
            }
            // delete from projects array
            let projects = [...newState.projects];
            const index = projects.findIndex(project => project.id === action.id);
            if (index >= 0) {
                projects.splice(index, 1);
            }
            newState.projects = projects;
            return newState;
        case projectConstants.DELETE_PROJECT_FAILURE:
            return { ...state, errors: action.errors };

        case workspaceConstants.SELECT_WORKSPACE_FAILURE:
            return { ...state, selectedWorkspace: undefined, selectedModel: undefined, editableModel: undefined, errors: action.error };
        case workspaceConstants.SELECT_WORKSPACE:
            const selectedModel = action.workspace.getCurrentModel();
            const editableModel = action.workspace.getCurrentCSModel();
            return { ...state, selectedWorkspace: action.workspace, selectedModel, editableModel };
        case workspaceConstants.DELETE_WORKSPACE_SUCCESS:
            let wsState = { ...state };
            // deleted ws = selected ws -> remove selected ws
            if (state.selectedWorkspace && state.selectedWorkspace.id === action.id) {
                wsState.selectedWorkspace = undefined;
                wsState.selectedModel = undefined;
                wsState.editableModel = undefined;
            }
            return wsState;
        case modelConstants.UPDATE_EDITABLE_MODEL:
            return { ...state, editableModel: action.model };
        default:
            return state;
    }
}
