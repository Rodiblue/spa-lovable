import { dashboardService } from '../../services/index';
import { dashboardConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { IDashboard, Dashboard } from '../../models';
import { _t } from '../../localization';
import { store } from './../store';
import { deepEqual } from '../../utils/deepequal';
export const dashboardActions = {
    getDashboardList,
    createNewDashboard,
    selectDashboard,
    deleteDashboard
};

/**
 * @param {string} workspaceId GUID of Workspace
 * @param {boolean} showMessage Whether to show alert/message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedDashboard)
 * @returns {Function} Async action func
 */
function getDashboardList(workspaceId: string, showMessage: boolean = true, refreshDependent: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getDashboardListRequested(workspaceId));

        const response = await dashboardService.getDashboardList(workspaceId);
        if (!response.success) {
            dispatch(getDashboardListFailed(response.errors));
        } else {
            const dashboardsJson = response.data;
            let dashboards: Dashboard[] = [];
            for (let dashboardObj of dashboardsJson) {
                let dashboard = (new Dashboard()).fromJsonObj(dashboardObj);
                dashboards.push(dashboard);
            }

            dispatch(getDashboardListSuccess(dashboards));

            if (showMessage) {
                dispatch(alertActions.show(_t('loaded', _t('dashboard_list')), alertConstants.SUCCESS));
            }

            if (refreshDependent) {
                dispatch(refreshDependentData(dashboards));
            }

        }
    };

    function getDashboardListRequested(workspaceId: string) {
        return { type: dashboardConstants.LOAD_DASHBOARDS_REQUEST, workspaceId };
    }
    function getDashboardListFailed(errors: string | string[] | undefined) {
        return { type: dashboardConstants.LOAD_DASHBOARDS_FAILURE, errors };
    }
    function getDashboardListSuccess(dashboards: any) {
        return { type: dashboardConstants.LOAD_DASHBOARDS_SUCCESS, dashboards };
    }
}

/**
 *
 * @param {string} workspaceId GUID of Workspace
 * @param {string} functionId GUID of Workspace
 * @param {string} name New dashboard name
 * @returns {Function} Async action func
 */
function createNewDashboard(workspaceId: string, functionId: string, name: string): Function {
    return async (dispatch: Function) => {
        dispatch(createNewDashboardRequested(workspaceId, functionId));

        const response = await dashboardService.createNewDashboard(workspaceId, functionId, name);

        if (!response.success) {
            dispatch(createNewDashboardFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            const dashboardJson = response.data;
            let dashboard = (new Dashboard()).fromJsonObj(dashboardJson);

            dispatch(createNewDashboardSuccess(dashboard));
            dispatch(getDashboardList(workspaceId, false));
            dispatch(alertActions.show(_t('added', _t('dashboard')), alertConstants.SUCCESS));
        }
    };

    function createNewDashboardRequested(workspaceId: string, name: string) {
        return { type: dashboardConstants.CREATE_DASHBOARD_REQUEST, workspaceId, functionId, name };
    }
    function createNewDashboardFailed(errors: string | string[] | undefined) {
        return { type: dashboardConstants.CREATE_DASHBOARD_FAILURE, errors };
    }
    function createNewDashboardSuccess(dashboard: any) {
        return { type: dashboardConstants.CREATE_DASHBOARD_SUCCESS, dashboard };
    }
}

/**
 *
 * @param {IDashboard} dashboard Dashboard object
 * @returns {object} Action object
 */
function selectDashboard(dashboard: IDashboard): any {
    return { type: dashboardConstants.SELECT_DASHBOARD, dashboard };
}


/**
 * Refresh appData from IDashboard list
 *
 * @param {IDashboard[]} dashboards IDashboard list
 * @returns {Function} action func
 */
function refreshDependentData(dashboards: IDashboard[]): Function {

    return (dispatch: Function) => {
        const { selectedDashboard } = store.getState().dashboardData || undefined;

        if (selectedDashboard) {
            const newSelectedDashboard = dashboards.find(dashboard => dashboard.id === selectedDashboard.id);
            if (newSelectedDashboard && !deepEqual(selectedDashboard, newSelectedDashboard)) {
                dispatch(selectDashboard(newSelectedDashboard));
            }
        }
    };
}

/**
 *
 * @param {string} workspaceId GUID of the Workspace
 * @param {string} id GUID of Dashboard
 * @returns {Function} Async action func
 */
function deleteDashboard(workspaceId: string, id: string): Function {
    return async (dispatch: Function) => {
        dispatch(deleteDashboardRequested(id));

        const response = await dashboardService.deleteDashboard(workspaceId, id);
        if (!response.success) {
            dispatch(deleteDashboardFailed(response.errors));
        } else {
            dispatch(deleteDashboardSuccess(id));
            dispatch(alertActions.show(_t('deleted', _t('dashboard')), alertConstants.SUCCESS));
        }
    };


    function deleteDashboardRequested(id: string) {
        return { type: dashboardConstants.DELETE_DASHBOARD_REQUEST, id };
    }
    function deleteDashboardFailed(errors: string | string[] | undefined) {
        return { type: dashboardConstants.DELETE_DASHBOARD_FAILURE, errors };
    }
    function deleteDashboardSuccess(id: string) {
        return { type: dashboardConstants.DELETE_DASHBOARD_SUCCESS, id };
    }
}