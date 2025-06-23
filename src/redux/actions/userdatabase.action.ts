import { userDatabaseConstants } from './constants.action';
import { UserDatabase } from '../../models';
import { userdatabaseService } from '../../services/userdatabase.service';

export const userdatabaseActions = {
    getUserdatabaseForWorkspace
};


/**
 * @param {string} workspaceId Workspace object
 * @returns {object} Action object
 */
function getUserdatabaseForWorkspace(workspaceId: string): Function {
    return async (dispatch: Function) => {

        if (!workspaceId) {
            return;
        }

        dispatch(getUserdatabaseForWorkspaceRequested(workspaceId));
        const response = await userdatabaseService.getUserdatabaseForWorkspace(workspaceId);

        if (!response.success) {
            dispatch(getUserdatabaseForWorkspaceFailed(response.errors));
            // dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            const userdbJson = response.data;
            console.log(userdbJson);
            const userdb: UserDatabase = new UserDatabase(workspaceId).fromJsonObj(userdbJson);
            dispatch(getUserdatabaseForWorkspaceSuccess(userdb));
        }

    };

    function getUserdatabaseForWorkspaceRequested(workspaceId: string) {
        return { type: userDatabaseConstants.LOAD_USERDB_FOR_WORKSPACE_REQUEST, workspaceId };
    }
    function getUserdatabaseForWorkspaceFailed(errors: string | string[] | undefined) {
        return { type: userDatabaseConstants.LOAD_USERDB_FOR_WORKSPACE_FAILURE, errors };
    }
    function getUserdatabaseForWorkspaceSuccess(userdatabase: UserDatabase) {
        return { type: userDatabaseConstants.LOAD_USERDB_FOR_WORKSPACE_SUCCESS, userdatabase };
    }

}

