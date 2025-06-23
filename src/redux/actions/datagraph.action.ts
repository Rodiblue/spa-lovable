import { alertConstants, dataGraphConstants } from './constants.action';
import { dataGraphService } from './../../services/datagraph.service';
import { IDataGraphInstance } from '../../models';
import { alertActions } from './alert.action';
import { _t } from '../../localization';
import { csFunctionActions } from './csFunction.action';
import { v4 as uuidv4 } from 'uuid';

// import { ConnectorData, ConnectorTypeCategory, ConnectorType, DataConnector, DataSource } from '../../models';


export const dataGraphActions = {
    getDataGraphInstances,
    getDataGraphInstance,
    setDataGraphInstanceUndefined,
    setDataGraphInstance,
    createDataGraphInstance,
    updateDataGraphInstance,
    removeDataGraphInstance,
    graphFunctionRunSuccessful
};


/**
 * get all Data-Graph-Instances
* @param {string} workspaceId Guid of the workspace
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action function
 */
function getDataGraphInstances(workspaceId: string, showMessage: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getDataGraphInstancesRequested());

        const response = await dataGraphService.getDataGraphInstances(workspaceId);
        if (!response.success) {
            dispatch(getDataGraphInstancesFailed(response.errors));
        } else {
            const graphInstances = response.data;
            dispatch(getDataGraphInstancesSuccess(graphInstances));

            if (showMessage) {
                // dispatch(alertActions.show(  ...  , alertConstants.SUCCESS));
            }
        }
    };

    function getDataGraphInstancesRequested() {
        return { type: dataGraphConstants.LOAD_DATA_GRAPH_INSTANCES_REQUEST };
    }
    function getDataGraphInstancesFailed(errors: string | string[] | undefined) {
        return { type: dataGraphConstants.LOAD_DATA_GRAPH_INSTANCES_FAILURE, errors };
    }
    function getDataGraphInstancesSuccess(graphInstances: IDataGraphInstance[]) {
        return { type: dataGraphConstants.LOAD_DATA_GRAPH_INSTANCES_SUCCESS, graphInstances };
    }
}



/**
 * get all Data-Graph-Instance
* @param {string} dataGraphInstanceId Guid of the data-graph-instance
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action function
 */
function getDataGraphInstance(dataGraphInstanceId: string, showMessage: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getDataGraphInstanceRequested());

        console.log('Start');
        const response = await dataGraphService.getDataGraphInstance(dataGraphInstanceId);
        console.log(response);
        if (!response.success) {
            dispatch(getDataGraphInstanceFailed(response.errors));
        } else {
            const graphInstance = response.data;
            dispatch(getDataGraphInstanceSuccess(graphInstance));

            if (showMessage) {
                // dispatch(alertActions.show(  ...  , alertConstants.SUCCESS));
            }
        }
    };

    function getDataGraphInstanceRequested() {
        return { type: dataGraphConstants.LOAD_DATA_GRAPH_INSTANCE_REQUEST };
    }
    function getDataGraphInstanceFailed(errors: string | string[] | undefined) {
        return { type: dataGraphConstants.LOAD_DATA_GRAPH_INSTANCE_FAILURE, errors };
    }
    function getDataGraphInstanceSuccess(graphInstance: IDataGraphInstance) {
        return { type: dataGraphConstants.LOAD_DATA_GRAPH_INSTANCE_SUCCESS, graphInstance };
    }
}

/**
 * set Data-Graph-Instance undefined
 * @returns {Function} Async action function
 */
function setDataGraphInstanceUndefined(): Function {
    return async (dispatch: Function) => {
        dispatch(setDataGraphInstanceUndefined(undefined));
    };

    function setDataGraphInstanceUndefined(graphInstance: undefined) {
        return { type: dataGraphConstants.SET_DATA_GRAPH_INSTANCE_UNDEFINED, graphInstance };
    }
}


/**
 * set Data-Graph-Instance undefined
 * @returns {Function} Async action function
 */
function setDataGraphInstance(graphInstance: IDataGraphInstance): Function {
    return async (dispatch: Function) => {
        dispatch(set_DataGraphInstance(graphInstance));
    };

    function set_DataGraphInstance(graphInstance: IDataGraphInstance) {
        return { type: dataGraphConstants.SET_DATA_GRAPH_INSTANCE, graphInstance };
    }
}

/**
 * function run successful
 * @param workspaceId
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action function
 */
function graphFunctionRunSuccessful(workspaceId: string, showMessage: boolean = false): Function {
    return (dispatch: Function) => {
        let result =  uuidv4();
        dispatch(graphFunctionRunSuccessfulResult(result.toString()));
    };

    function graphFunctionRunSuccessfulResult(result: string) {
        return { type: dataGraphConstants.RUN_DATA_GRAPH_FUNCTION_SUCCESS, result };
    }
}

/**
 * create Data-Graph-Instance
 * @param {IDataGraphInstance} dataGraphInstance data-graph-instance-obj
 * @param workspaceId
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action function
 */
function createDataGraphInstance(dataGraphInstance: IDataGraphInstance, workspaceId: string, showMessage: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(createDataGraphInstanceRequested());

        const response = await dataGraphService.createDataGraphInstance(dataGraphInstance);
        if (!response.success) {
            dispatch(createDataGraphInstanceFailed(response.errors));
        } else {
            dispatch(createDataGraphInstanceSuccess(dataGraphInstance));
            dispatch(getDataGraphInstances(workspaceId, false));
            dispatch(csFunctionActions.getCsFunctionList(workspaceId, false));
            dispatch(alertActions.show(_t('added', _t('data_graph_instance')), alertConstants.SUCCESS));

            if (showMessage) {
                // dispatch(alertActions.show(  ...  , alertConstants.SUCCESS));
            }
        }
    };

    function createDataGraphInstanceRequested() {
        return { type: dataGraphConstants.CREATE_DATA_GRAPH_INSTANCE_REQUEST };
    }
    function createDataGraphInstanceFailed(errors: string | string[] | undefined) {
        return { type: dataGraphConstants.CREATE_DATA_GRAPH_INSTANCE_FAILURE, errors };
    }
    function createDataGraphInstanceSuccess(graphInstance: IDataGraphInstance) {
        return { type: dataGraphConstants.CREATE_DATA_GRAPH_INSTANCE_SUCCESS, graphInstance };
    }
}



/**
 * update Data-Graph-Instance
 * @param {IDataGraphInstance} dataGraphInstance data-graph-instance-obj
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action function
 */
function updateDataGraphInstance(dataGraphInstance: IDataGraphInstance, showMessage: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(updateDataGraphInstanceRequested());

        const response = await dataGraphService.updateDataGraphInstance(dataGraphInstance);
        if (!response.success) {
            dispatch(updateDataGraphInstanceFailed(response.errors));
        } else {
            dispatch(updateDataGraphInstanceSuccess(dataGraphInstance));
            dispatch(getDataGraphInstances(dataGraphInstance.workspaceId, false));
            dispatch(alertActions.show(_t('updated', _t('data_graph_instance')), alertConstants.SUCCESS));

            if (showMessage) {
                // dispatch(alertActions.show(  ...  , alertConstants.SUCCESS));
            }
        }
    };

    function updateDataGraphInstanceRequested() {
        return { type: dataGraphConstants.UPDATE_DATA_GRAPH_INSTANCE_REQUEST };
    }
    function updateDataGraphInstanceFailed(errors: string | string[] | undefined) {
        return { type: dataGraphConstants.UPDATE_DATA_GRAPH_INSTANCE_FAILURE, errors };
    }
    function updateDataGraphInstanceSuccess(graphInstance: IDataGraphInstance) {
        return { type: dataGraphConstants.UPDATE_DATA_GRAPH_INSTANCE_SUCCESS, graphInstance };
    }
}


/**
 * remove Data-Graph-Instance
 * @param {IDataGraphInstance} dataGraphInstance data-graph-instance-obj
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action function
 */
function removeDataGraphInstance(dataGraphInstance: IDataGraphInstance, showMessage: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(removeDataGraphInstanceRequested());

        const response = await dataGraphService.removeDataGraphInstance(dataGraphInstance.id);
        if (!response.success) {
            dispatch(removeDataGraphInstanceFailed(response.errors));
        } else {
            dispatch(removeDataGraphInstanceSuccess(dataGraphInstance));
            dispatch(getDataGraphInstances(dataGraphInstance.workspaceId, false));
            dispatch(alertActions.show(_t('deleted', _t('data_graph_instance')), alertConstants.SUCCESS));

            if (showMessage) {
                // dispatch(alertActions.show(  ...  , alertConstants.SUCCESS));
            }
        }
    };

    function removeDataGraphInstanceRequested() {
        return { type: dataGraphConstants.DELETE_DATA_GRAPH_INSTANCE_REQUEST };
    }
    function removeDataGraphInstanceFailed(errors: string | string[] | undefined) {
        return { type: dataGraphConstants.DELETE_DATA_GRAPH_INSTANCE_FAILURE, errors };
    }
    function removeDataGraphInstanceSuccess(graphInstance: IDataGraphInstance) {
        return { type: dataGraphConstants.DELETE_DATA_GRAPH_INSTANCE_SUCCESS, graphInstance };
    }
}