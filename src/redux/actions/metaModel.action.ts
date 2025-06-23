import { metaModelService } from '../../services/index';
import { metaModelConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { IModel } from '../../models';
import { _t } from '../../localization';
import { store } from '../store';

export const metaModelActions = {
    getPublicMetaModels,
    getPrivateMetaModels,
    getPrivateMetaModel,
    selectMetaModel,
    updateSelectedMetaModel,
    createPrivateMetaModel,
    deletePrivateMetaModel
};

/**
 *
 * @returns {Function} Async action func
 */
function getPublicMetaModels(): Function {
    return async (dispatch: Function) => {
        dispatch(getPublicMetaModelsRequested());

        const response = await metaModelService.getPublicMetaModels();
        if (!response.success) {
            dispatch(getPublicMetaModelsFailed(response.errors));
        } else {
            const models = response.data;

            dispatch(getPublicMetaModelsSuccess(models));
            // dispatch(alertActions.show(_t('loaded', _t('metamodel_list')), alertConstants.SUCCESS));

            dispatch(updateSelectedMetaModel(models));
        }
    };

    function getPublicMetaModelsRequested() {
        return { type: metaModelConstants.LOAD_METAMODELS_REQUEST };
    }
    function getPublicMetaModelsFailed(errors: string | string[] | undefined) {
        return { type: metaModelConstants.LOAD_METAMODELS_FAILURE, errors };
    }
    function getPublicMetaModelsSuccess(models: any) {
        return { type: metaModelConstants.LOAD_METAMODELS_SUCCESS, models };
    }
}

/**
 *
 * @returns {Function} Async action func
 */
function getPrivateMetaModels(): Function {
    return async (dispatch: Function) => {
        //
        dispatch(getPrivateMetaModelsRequested());

        const response = await metaModelService.getPrivateMetaModels();

        if (!response.success) {
            dispatch(getPrivateMetaModelsFailed(response.errors));
            dispatch(
                alertActions.show(_t('response_failure'), alertConstants.ERROR)
            );
        } else {
            const models = response.data;

            dispatch(getPrivateMetaModelsSuccess(models));
            // dispatch(alertActions.show(_t('loaded', _t('private_models')), alertConstants.SUCCESS));
        }
    };

    function getPrivateMetaModelsRequested() {
        return { type: metaModelConstants.LOAD_PRIVATE_METAMODELS_REQUEST };
    }
    function getPrivateMetaModelsFailed(errors: string | string[] | undefined) {
        return {
            type: metaModelConstants.LOAD_PRIVATE_METAMODELS_FAILURE,
            errors
        };
    }
    function getPrivateMetaModelsSuccess(models: any) {
        return {
            type: metaModelConstants.LOAD_PRIVATE_METAMODELS_SUCCESS,
            models
        };
    }
}

/**
 *  @param {string} id Model id
 * @returns {Function} Async action func
 */
function getPrivateMetaModel(id: string): Function {
    return async (dispatch: Function) => {
        //
        dispatch(getPrivateMetaModelRequested());

        const response = await metaModelService.getPrivateMetaModel(id);

        if (!response.success) {
            dispatch(getPrivateMetaModelFailed(response.errors));
            dispatch(
                alertActions.show(_t('response_failure'), alertConstants.ERROR)
            );
        } else {
            const models = response.data;

            dispatch(getPrivateMetaModelSuccess(models));
            dispatch(getPublicMetaModels());
            // dispatch(alertActions.show(_t('loaded', _t('model')), alertConstants.SUCCESS));
        }
    };

    function getPrivateMetaModelRequested() {
        return { type: metaModelConstants.LOAD_PRIVATE_METAMODELS_REQUEST };
    }
    function getPrivateMetaModelFailed(errors: string | string[] | undefined) {
        return {
            type: metaModelConstants.LOAD_PRIVATE_METAMODELS_FAILURE,
            errors
        };
    }
    function getPrivateMetaModelSuccess(models: any) {
        return {
            type: metaModelConstants.LOAD_PRIVATE_METAMODELS_SUCCESS,
            models
        };
    }
}

/**
 *
 * @param {IModel} model Model object
 * @returns {object} Action object
 */
function selectMetaModel(model: IModel): any {
    return { type: metaModelConstants.SELECT_METAMODEL, model };
}

/**
 * @param {IModel[]} metaModels M array
 * @returns {object} Action object
 */
function updateSelectedMetaModel(metaModels: IModel[]): any {
    let { selectedMetaModel } = store.getState().metaModels || undefined;
    if (selectedMetaModel) {
        selectedMetaModel = metaModels.find(
            (metaModels) => metaModels.id === selectedMetaModel.id
        );
    }
    return {
        type: metaModelConstants.UPDATE_SELECTED_METAMODEL,
        model: selectedMetaModel
    };
}

/**
 *
 * @param {IModel} model model Object
 * @returns {Function} Async action func
 */
function createPrivateMetaModel(model: IModel): Function {
    return async (dispatch: Function) => {
        //
        dispatch(createPrivateMetaModelRequested(model));

        const response = await metaModelService.createPrivateMetaModel(model);

        if (!response.success) {
            dispatch(createPrivateMetaModelFailed(response.errors));
            dispatch(
                alertActions.show(_t('response_failure'), alertConstants.ERROR)
            );
        } else {
            const model = response.data;

            dispatch(createPrivateMetaModelSuccess(model));
            dispatch(getPublicMetaModels());
            dispatch(
                alertActions.show(
                    _t('added', _t('model')),
                    alertConstants.SUCCESS
                )
            );
        }
    };

    function createPrivateMetaModelRequested(model: any) {
        return { type: metaModelConstants.CREATE_METAMODEL_REQUEST, model };
    }
    function createPrivateMetaModelFailed(
        errors: string | string[] | undefined
    ) {
        return { type: metaModelConstants.CREATE_METAMODEL_FAILURE, errors };
    }
    function createPrivateMetaModelSuccess(model: any) {
        return { type: metaModelConstants.CREATE_METAMODEL_SUCCESS, model };
    }
}

/**
 *
 * @param {string} id GUID of Project
 * @returns {Function} Async action func
 */
function deletePrivateMetaModel(id: string): Function {
    return async (dispatch: Function) => {
        dispatch(deletePrivateMetaModelRequested(id));

        const response = await metaModelService.deletePrivateMetaModel(id);
        if (!response.success) {
            dispatch(deletePrivateMetaModelFailed(response.errors));
        } else {
            dispatch(deleteProjectSuccess(id));
            dispatch(
                alertActions.show(
                    _t('deleted', _t('model')),
                    alertConstants.SUCCESS
                )
            );
        }
    };

    function deletePrivateMetaModelRequested(id: string) {
        return { type: metaModelConstants.DELETE_METAMODEL_REQUEST, id };
    }
    function deletePrivateMetaModelFailed(
        errors: string | string[] | undefined
    ) {
        return { type: metaModelConstants.DELETE_METAMODEL_FAILURE, errors };
    }
    function deleteProjectSuccess(id: string) {
        return { type: metaModelConstants.DELETE_METAMODEL_SUCCESS, id };
    }
}
