import { modelService } from '../../services/index';
import { modelConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { _t } from '../../localization';
import { projectActions } from './project.action';
import { IModel } from '../../models';
import { CSModel } from '../../models/modeller';

export const modelActions = {
    createModel,
    updateModel,
    editStoreModel
};


/**
 * @param {string} userId User GUID
 * @param {string} workspaceId Workspace GUID
 * @param {string} name Name of new model
 * @param {string} jsonData CSModel serialized to JSON string
 * @param {string} publicModelId GUID of public model
 * @returns {Function} Async action func
 */
function createModel(userId: string, workspaceId: string, name: string, jsonData: string, publicModelId: string): Function {
    return async (dispatch: Function) => {
        //
        dispatch(createModelRequested(workspaceId, name, jsonData, publicModelId));

        const response = await modelService.createModel(workspaceId, name, jsonData, publicModelId);

        if (!response.success) {
            dispatch(createModelFailed(response.errors));
            dispatch(alertActions.show(_t('response_failure'), alertConstants.ERROR));
        } else {
            const model = response.data;

            dispatch(createModelSuccess(model));
            dispatch(projectActions.getProjectList(userId, false, true));
            dispatch(alertActions.show(_t('added', _t('model')), alertConstants.SUCCESS));
        }
    };

    function createModelRequested(workspaceId: string, name: string, description: string, publicModelId: string) {
        return { type: modelConstants.CREATE_MODEL_REQUEST, workspaceId, name, jsonData, publicModelId };
    }
    function createModelFailed(errors: string | string[] | undefined) {
        return { type: modelConstants.CREATE_MODEL_FAILURE, errors };
    }
    function createModelSuccess(model: any) {
        return { type: modelConstants.CREATE_MODEL_SUCCESS, model };
    }
}





function updateModel(userId: string, model: IModel): Function {
    return async (dispatch: Function) => {
        dispatch(updateModelRequested(model));
        const { id, workspaceId, name, isFinal, jsonData, publicModelId } = model;
        const response = await modelService.updateModel(id, workspaceId, name, isFinal, jsonData, publicModelId);
        if (!response.success) {
            dispatch(updateModelFailed(response.errors));
            dispatch(alertActions.show(_t('not_saved', _t('model')), alertConstants.ERROR));
        } else {
            dispatch(updateModelSuccess());
            dispatch(projectActions.getProjectList(userId, false, true));
            dispatch(alertActions.show(_t('updated', _t('model')), alertConstants.SUCCESS));
        }
    };

    function updateModelRequested(model: IModel) {
        return { type: modelConstants.UPDATE_MODEL_REQUEST, model };
    }
    function updateModelFailed(errors: string | string[] | undefined) {
        return { type: modelConstants.UPDATE_MODEL_FAILURE, errors };
    }
    function updateModelSuccess() {
        return { type: modelConstants.UPDATE_MODEL_SUCCESS };
    }
}




function editStoreModel(model: CSModel): Function {
    return (dispatch: Function) => {
        dispatch(updateEditableModel(model));
    };

    function updateEditableModel(model: CSModel) {
        return { type: modelConstants.UPDATE_EDITABLE_MODEL, model };
    }
}


