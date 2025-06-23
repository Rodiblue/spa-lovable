import { dashboardConstants, workspaceConstants } from './../actions/constants.action';
import { IDashboard, IWorkspace, IModel } from '../../models';

interface IDashboardState {
    dashboards: IDashboard[];
    selectedDashboard: IDashboard | undefined;
    selectedWorkspace: IWorkspace | undefined;
    workspaceModels: IModel[] | undefined;
    errors: string | string[] | undefined;
}


const initialState: IDashboardState = {
    dashboards: [],
    selectedDashboard: undefined,
    selectedWorkspace: undefined,
    workspaceModels: undefined,
    errors: undefined
};

// Werte im State ändern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function dashboards(state = initialState, action: any) {

    switch (action.type) {
        // LOAD
        case dashboardConstants.LOAD_DASHBOARDS_REQUEST:
            return state;
        case dashboardConstants.LOAD_DASHBOARDS_SUCCESS:
            return { ...state, dashboards: action.dashboards };
        case dashboardConstants.LOAD_DASHBOARDS_FAILURE:
            return { ...state, errors: action.errors };
        // CREATE
        case dashboardConstants.CREATE_DASHBOARD_REQUEST:
            return state;
        case dashboardConstants.CREATE_DASHBOARD_SUCCESS:
            return state;
        case dashboardConstants.CREATE_DASHBOARD_FAILURE:
            return { ...state, errors: action.errors };
        // SELECT
        case dashboardConstants.SELECT_DASHBOARD:
            return { ...state, selectedDashboard: action.dashboard };
        // DELETE
        case dashboardConstants.DELETE_DASHBOARD_REQUEST:
            return state;
        case dashboardConstants.DELETE_DASHBOARD_SUCCESS:
            let newState = { ...state };
            // deleted dashboard = selected dashboard -> remove selected dashboard
            if (state.selectedDashboard && state.selectedDashboard.id === action.id) {
                newState.selectedDashboard = undefined;
            }
            // delete from dashboards array
            let dashboards = [...newState.dashboards];
            const index = dashboards.findIndex(dashboard => dashboard.id === action.id);
            if (index >= 0) {
                dashboards.splice(index, 1);
            }
            newState.dashboards = dashboards;
            return newState;
        case dashboardConstants.DELETE_DASHBOARD_FAILURE:
            return { ...state, errors: action.errors };
        case workspaceConstants.SELECT_WORKSPACE_FAILURE:
            return { ...state, selectedWorkspace: undefined, errors: action.error };
        case workspaceConstants.SELECT_WORKSPACE:
            return { ...state, selectedWorkspace: action.workspace };
        case workspaceConstants.DELETE_WORKSPACE_SUCCESS:
            let wsState = { ...state };
            // deleted ws = selected ws -> remove selected ws
            if (state.selectedWorkspace && state.selectedWorkspace.id === action.id) {
                wsState.selectedWorkspace = undefined;
            }
            return wsState;
        default:
            return state;
    }
}
