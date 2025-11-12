import { csFunctionService } from '../../services/index';
import { csFunctionConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { _t } from '../../localization';
import ICsFunction from '../../models/csFunction';
import { CsFunctionParameter } from '../../models/csFunctionParameter';
import { ICsFunctionParameter } from '../../models';
import { FunctionAnswer } from '../reducers/csFunction.reducer';
import { ISocketMessage } from '../../signalr';
import { AnyAction, ThunkAction } from '@reduxjs/toolkit';
import { RootState } from '../reducers';

export const csFunctionActions = {
    getCsFunctionList,
    getFunctionScript,
    getFunctionCaterories,
    getFunctionParameterTypes,
    selectCsFunction,
    selectOptimizeCsFunction,
    selectImpactCsFunction,
    selectAIAssistentCsFunction,
    callFunction,
    callTemplateFunction,
    createCsFunction,
    updateCsFunctionScript,
    updateFunctionDict,
    deleteUserCsFunction,
    updateCsFunctionParamater,
    getCSFunctionTaskList,
    getCSFunctionTaskInfo,
    startFunctionWorkflow,
    getFunctionWorkflowStatus,
    clearFunctionData,

    updateCsFuncUpdate,
    updateAiFuncParamAndCallFunc,
    aiCsFuncUpdateStart,
    aiCsFuncUpdateStep,
    aiCsFuncUpdateEnd,
    aiCsFuncUpdateError,


    updateLastFunctionCall,
    updateLastFunctionCallMessage,
    updateSelectedGraphFunction,

    updateImpactFunctionLoading,

};

/**
 * @param {string} workspaceId GUID of Workspace
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedCsFunction)
 * @returns {Function} Async action func
 */
function getCsFunctionList(workspaceId?: string | undefined, showMessage: boolean = false, refreshDependent: boolean = false): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    if (workspaceId === undefined) {
        workspaceId = '00000000-0000-0000-0000-000000000000';
    }
    return async (dispatch) => {
        dispatch(getCsFunctionListRequested(workspaceId!));

        const response = await csFunctionService.getCsFunctionList(workspaceId!);
        if (!response.success) {
            dispatch(getCsFunctionListFailed(response.errors));
        } else {
            const csFunctions = response.data;
            dispatch(getCsFunctionListSuccess(csFunctions));

            if (showMessage) {
                // dispatch(alertActions.show(_t('loaded', _t('project_list')), alertConstants.SUCCESS));
            }
            if (refreshDependent) {
                // ToDos
                // dispatch(refreshDependentData(csFunctionListDTO));
            }
        }
    };

    function getCsFunctionListRequested(workspaceId: string) {
        return { type: csFunctionConstants.LOAD_CSFUNCTION_REQUEST, workspaceId };
    }
    function getCsFunctionListFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.LOAD_CSFUNCTION_FAILURE, errors };
    }
    function getCsFunctionListSuccess(csFunctions: any) {
        if (workspaceId === '00000000-0000-0000-0000-000000000000') {
            return { type: csFunctionConstants.LOAD_CSFUNCTION_SUCCESS, csFunctions };
        } else {
            return { type: csFunctionConstants.LOAD_CSWSFUNCTION_SUCCESS, csWsFunctions: csFunctions };
        }
    }
}


/**
 * @param {string} userId GUID of User
 * @param {string} functionId function id
 * @param {boolean} isBase64 true if base64 encoded
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function getFunctionScript(userId: string, functionId: string, isBase64: boolean, showMessage: boolean, refreshDependent: boolean): Function {
    return async (dispatch: Function) => {
        dispatch(getFunctionScriptRequested(userId));

        const response = await csFunctionService.getFunctionScript(functionId, isBase64);
        if (!response.success) {
            dispatch(getFunctionScriptFailed(response.errors));
        } else {
            const functionScript = response.data;
            dispatch(getFunctionScriptSuccess(functionScript));

            if (showMessage) {
                // dispatch(alertActions.show(_t('loaded', _t('project_list')), alertConstants.SUCCESS));
                // console.log('getFunctionScript');
            }
            if (refreshDependent) {
                // TODO?!
            }
        }
    };

    function getFunctionScriptRequested(userId: string) {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONSCRIPT_REQUEST, userId };
    }
    function getFunctionScriptFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONSCRIPT_FAILURE, errors };
    }
    function getFunctionScriptSuccess(functionScript: any) {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONSCRIPT_SUCCESS, functionScript };
    }
}

/**
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function getFunctionCaterories(showMessage: boolean = false, refreshDependent: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getFunctionCateroriesRequested());

        const response = await csFunctionService.getFunctionCaterories();
        if (!response.success) {
            dispatch(getFunctionCateroriesFailed(response.errors));
        } else {
            const csFunctionCategories = response.data;
            dispatch(getFunctionCateroriesSuccess(csFunctionCategories));

            if (showMessage) {
                // define message if needed
                // dispatch(alertActions.show(_t('loaded', _t('project_list')), alertConstants.SUCCESS));
                // console.log('getFunctionCaterories success');
            }

            if (refreshDependent) {
                // TODO?!

            }
        }
    };


    function getFunctionCateroriesRequested() {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONCATEGORIES_REQUEST };
    }
    function getFunctionCateroriesFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONCATEGORIES_FAILURE, errors };
    }
    function getFunctionCateroriesSuccess(csFunctionCategories: any[]) {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONCATEGORIES_SUCCESS, csFunctionCategories };
    }
}

/**
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function getFunctionParameterTypes(showMessage: boolean = false, refreshDependent: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getFunctionParameterTypesRequested());

        const response = await csFunctionService.getFunctionParameterTypes();
        if (!response.success) {
            dispatch(getFunctionParameterTypesFailed(response.errors));
        } else {
            const functionParameterTypes = response.data;
            dispatch(getFunctionParameterTypesSuccess(functionParameterTypes));

            if (showMessage) {
                // Define message
                // console.log('getFunctionParameterTypes success');
            }

            if (refreshDependent) {
                // TODO?!

            }
        }
    };

    function getFunctionParameterTypesRequested() {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONPARAMETERTYPES_REQUEST };
    }
    function getFunctionParameterTypesFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONPARAMETERTYPES_FAILURE, errors };
    }
    function getFunctionParameterTypesSuccess(functionParameterTypes: any) {
        return { type: csFunctionConstants.LOAD_CSFUNCTIONPARAMETERTYPES_SUCCESS, functionParameterTypes };
    }
}

/**
 *
 * @param {ICsFunction} csFunction function object
 * @returns {object} Action object
 */
function selectCsFunction(csFunction: ICsFunction): any {
    return { type: csFunctionConstants.SELECT_CSFUNCTION, csFunction };
}

/**
 *
 * @param {ICsFunction} csFunction function object
 * @returns {object} Action object
 */
function selectOptimizeCsFunction(csFunction: ICsFunction): any {
    return (dispatch: Function) => {
        dispatch({ type: csFunctionConstants.SELECT_OPTIMIZE_CSFUNCTION, csFunction });
    };
}



function updateCsFuncUpdate(csFuncUpdate: {updated: boolean}): any {
    return (dispatch: Function) => {
        dispatch({ type: csFunctionConstants.UPDATE_CS_FUNC_UPDATE, csFuncUpdate });
    };
}



/**
 *
 * @param {ICsFunction} csFunction function object
 * @returns {object} Action object
 */
function selectImpactCsFunction(csFunction: ICsFunction): any {
    return (dispatch: Function) => {
        dispatch({ type: csFunctionConstants.SELECT_IMPACT_CSFUNCTION, csFunction });
    };
};

/**
 *
 * @param {ICsFunction} csFunction function object
 * @returns {object} Action object
 */
function selectAIAssistentCsFunction(selectedAIAssistentFunction: ICsFunction | undefined): any {
    return (dispatch: Function) => {
        dispatch({ type: csFunctionConstants.SELECT_AIASSISTENT_CSFUNCTION, selectedAIAssistentFunction });
    };
};

/**
 * @param {string} functionId functionId
 * @param {string} userId UserId
 * @param {string} workspaceId workspaceId
 * @param {ICsFunctionParameter[]} parameters parameter
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
export function callFunction(functionId: string, functionCategory: number, userId: string, workspaceId: string, parameters: ICsFunctionParameter[], showMessage: boolean, refreshDependent: boolean): Function {
    return async (dispatch: Function) => {
        console.log('111111')
        // dispatch(callFunctionRequested(userId));

        console.log(functionId);
        const response = await csFunctionService.callFunction(functionId, functionCategory, userId, workspaceId, parameters);
        console.log(response);
        if (!response.success) {
            dispatch(callFunctionFailed(response.errors));
            console.log('9999999999999999')
        } else {
            console.log('/EPPPPPPPPP');
            const functionScript = response.data;
            dispatch(callFunctionSuccess(functionScript));
            console.log('2222222222');
            if (showMessage) {
                dispatch(alertActions.show(_t('function_called'), alertConstants.SUCCESS));
                const csFuncUpdate: {updated: boolean} = {updated: true}
                dispatch({ type: csFunctionConstants.UPDATE_CS_FUNC_UPDATE, csFuncUpdate });
            }

            if (refreshDependent) {
                // TODO?!
            }
        }
    };

    // function callFunctionRequested(userId: string) {
    //     return { type: csFunctionConstants.CALL_CSFUNCTION_REQUEST, userId };
    // }
    function callFunctionFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.CALL_CSFUNCTION_FAILURE, errors };
    }
    function callFunctionSuccess(functionScript: any) {
        return { type: csFunctionConstants.CALL_CSFUNCTION_SUCCESS, functionScript };
    }
}

/**
 * @param {string} userId UserId
 * @param {string} workspaceId workspaceId
 * @param {ICsFunctionParameter[]} parameters parameter
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
export function callTemplateFunction(functionCategory: number, userId: string, workspaceId: string, parameters: ICsFunctionParameter[], showMessage: boolean, refreshDependent: boolean): Function {
    return async (dispatch: Function) => {
        console.log('111111')
        // dispatch(callFunctionRequested(userId));

        const response = await csFunctionService.callTemplateFunction(functionCategory, userId, workspaceId, parameters);
        console.log(response);
        if (!response.success) {
            dispatch(callFunctionFailed(response.errors));
            console.log('9999999999999999')
        } else {
            console.log('/EPPPPPPPPP');
            const functionScript = response.data;
            dispatch(callFunctionSuccess(functionScript));
            console.log('2222222222');
            if (showMessage) {
                dispatch(alertActions.show(_t('function_called'), alertConstants.SUCCESS));
                const csFuncUpdate: {updated: boolean} = {updated: true}
                dispatch({ type: csFunctionConstants.UPDATE_CS_FUNC_UPDATE, csFuncUpdate });
            }

            if (refreshDependent) {
                // TODO?!
            }
        }
    };

    // function callFunctionRequested(userId: string) {
    //     return { type: csFunctionConstants.CALL_CSFUNCTION_REQUEST, userId };
    // }
    function callFunctionFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.CALL_CSFUNCTION_FAILURE, errors };
    }
    function callFunctionSuccess(functionScript: any) {
        return { type: csFunctionConstants.CALL_CSFUNCTION_SUCCESS, functionScript };
    }
}

/**
 * @param {string} userId UserId
 * @param {ICsFunction} csFunction FunctionDTO
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function createCsFunction(userId: string, csFunction: ICsFunction, showMessage: boolean, refreshDependent: boolean): Function {
    return async (dispatch: Function) => {
        dispatch(createCsFunctionRequested(userId));

        const response = await csFunctionService.createCsFunction(csFunction);
        console.log(response);
        if (!response.success) {
            dispatch(createCsFunctionFailed(response.errors));
                return false;
        } else {
            const csFunction = response.data;
            dispatch(createCsFunctionSuccess(csFunction));

            if (showMessage) {
                // Define message
            }

            if (refreshDependent) {
                // TODO?!

            }
            return true;
        }
    };

    function createCsFunctionRequested(userId: string) {
        return { type: csFunctionConstants.CREATE_CSFUNCTION_REQUEST, userId };
    }
    function createCsFunctionFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.CREATE_CSFUNCTION_FAILURE, errors };
    }
    function createCsFunctionSuccess(csFunction: ICsFunction) {
        return { type: csFunctionConstants.CREATE_CSFUNCTION_SUCCESS, csFunction };
    }
}

/**
 * @param {string} userId User Id
 * @param {string} functionId Function Id
 * @param {string} functionScript Function Script
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function updateCsFunctionScript(userId: string, functionId: string, functionScript: string, showMessage: boolean, refreshDependent: boolean): Function {
    console.log('Update script')
    // console.log(functionScript);
    return async (dispatch: Function) => {
        dispatch(updateCsFunctionScriptRequested(userId));

        const response = await csFunctionService.updateCsFunctionScript(functionId, functionScript);
        // console.log(response);
        if (!response.success) {
            dispatch(updateCsFunctionScriptFailed(response.errors));
            return false;
        } else {
            const csFunction = response.data;
            dispatch(updateCsFunctionScriptSuccess(csFunction));

            if (showMessage) {
                // Define message
            }

            if (refreshDependent) {
                // TODO?!

            }
            return true;
        }
    };

    function updateCsFunctionScriptRequested(userId: string) {
        return { type: csFunctionConstants.UPDATE_CSFUNCTION_REQUEST, userId };
    }
    function updateCsFunctionScriptFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.UPDATE_CSFUNCTION_FAILURE, errors };
    }
    function updateCsFunctionScriptSuccess(functionScript: any) {
        return { type: csFunctionConstants.UPDATE_CSFUNCTION_SUCCESS, functionScript };
    }
}


/**
 * @param {string} userId User Id
 * @param {string} functionId Function Id
 * @param {ICsFunction} functionDict Function dict
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function updateFunctionDict(userId: string, functionId: string, functionDict: ICsFunction, showMessage: boolean, refreshDependent: boolean): Function {
    return async (dispatch: Function) => {

        dispatch(updateFunctionDictRequested(userId));
        const response = await csFunctionService.updateFunctionDict(functionId, functionDict);
        console.log(response);

        if (!response.success) {
            dispatch(updateFunctionDictFailed(response.errors));
        } else {
            const csFunction = response.data;
            dispatch(updateFunctionDictSuccess(csFunction));

            if (showMessage) {
                dispatch(alertActions.show(_t('saved', _t('function')), alertConstants.SUCCESS));
            }

            if (refreshDependent) {
                // TODO?!

            }
        }
    };

    function updateFunctionDictRequested(userId: string) {
        return { type: csFunctionConstants.UPDATE_CSFUNCTIONDICT_REQUEST, userId };
    }
    function updateFunctionDictFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.UPDATE_CSFUNCTIONDICT_FAILURE, errors };
    }
    function updateFunctionDictSuccess(functionDict: any) {
        return { type: csFunctionConstants.UPDATE_CSFUNCTIONDICT_SUCCESS, functionDict };
    }
}



/**
 * @param {string} functionId Function Id
 * @param {boolean} showMessage show alert message
 * @param {boolean} refreshDependent Whether to refresh dependent objects (like selectedProject)
 * @returns {Function} Async action func
 */
function deleteUserCsFunction(functionId: string, showMessage?: boolean, refreshDependent?: boolean): Function {
    return async (dispatch: Function) => {
        dispatch(deleteUserCsFunctionRequested(functionId));

        const response = await csFunctionService.deleteUserCsFunction(functionId);
        if (!response.success) {
            dispatch(deleteUserCsFunctionFailed(response.errors));
        } else {
            dispatch(deleteUserCsFunctionSuccess(functionId));
        }
        if (showMessage) {
            dispatch(alertActions.show(_t('deleted', _t('function')), alertConstants.SUCCESS));
            // console.log('DELETE USER csFUNCTION');
        }
        if (refreshDependent) {
            // TODO?!
        }
    };

    function deleteUserCsFunctionRequested(userId: string) {
        return { type: csFunctionConstants.DELETE_CSFUNCTION_REQUEST, userId };
    }
    function deleteUserCsFunctionFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.DELETE_CSFUNCTION_FAILURE, errors };
    }
    function deleteUserCsFunctionSuccess(id: any) {
        return { type: csFunctionConstants.DELETE_CSFUNCTION_SUCCESS, id };
    }
}


function updateCsFunctionParamater(id: string, value: any): Function {
    return (dispatch: Function) => {
        // some defaulValue are expected as stringified json (e.g. Multiselect)
        value = CsFunctionParameter.getDefaultValueAsString(value);
        dispatch({ type: csFunctionConstants.UPDATE_CSFUNCTION_PARAMETER, id, value });
    };
}

function updateSelectedGraphFunction(selectedGraphFunction: {value: ICsFunction | undefined}): Function {
    return (dispatch: Function) => {
        dispatch({ type: csFunctionConstants.UPDATE_SELECTED_GRAPH_FUNCTION, selectedGraphFunction });
    };
}

function getCSFunctionTaskList() { }

function getCSFunctionTaskInfo() { }


function startFunctionWorkflow(workspaceId: string): Function {
    return async (dispatch: Function) => {
        // some defaulValue are expected as stringified json (e.g. Multiselect)
        const response = await csFunctionService.startFunctionWorkflow(workspaceId);
        console.log(response);
        dispatch({ type: csFunctionConstants.START_CSFUNCTION_WORKFLOW, response });
    };
}

function getFunctionWorkflowStatus(workspaceId: string): Function {
    return async (dispatch: Function) => {
        // some defaulValue are expected as stringified json (e.g. Multiselect)
        const response = await csFunctionService.getFunctionWorkflowStatus(workspaceId);
        console.log(response);
        dispatch({ type: csFunctionConstants.GET_CSFUNCTION_WORKRKFLOW_STATUS, response });
    };
}

function aiCsFuncUpdateStart(): Function {
    return async (dispatch: Function) => {
        const start: boolean = true;
        dispatch({ type: csFunctionConstants.AI_CS_FUNC_UPDATE_START, start });
    };
}

function aiCsFuncUpdateStep(): Function {
    return async (dispatch: Function) => {
        const step: boolean = true;
        dispatch({ type: csFunctionConstants.AI_CS_FUNC_UPDATE_STEP, step });
    };
}

function aiCsFuncUpdateEnd(): Function {
    return async (dispatch: Function) => {
        const end: boolean = false;
        dispatch({ type: csFunctionConstants.AI_CS_FUNC_UPDATE_END, end });
    };
}

function aiCsFuncUpdateError(): Function {
    return async (dispatch: Function) => {
        const error: boolean = true;
        dispatch({ type: csFunctionConstants.AI_CS_FUNC_UPDATE_ERROR, error });
    };
}

function updateImpactFunctionLoading (impact_function_loading: boolean): Function {
    return async (dispatch: Function) => {
        dispatch({ type: csFunctionConstants.UPDATE_IMPACT_FUNCTION_LOADING, impact_function_loading });
    };
}

function updateLastFunctionCall(lastFunctionCall: {functionId: string; answer: FunctionAnswer;}): Function {
    console.log(lastFunctionCall);
    return async (dispatch: Function) => {
        dispatch({ type: csFunctionConstants.UPDATE_LAST_FUNCTION_CALL, lastFunctionCall });
    };
}

function updateLastFunctionCallMessage (last_function_call_message: ISocketMessage) {
    return async (dispatch: Function) => {
        dispatch({ type: csFunctionConstants.UPDATE_LAST_FUNCTION_CALL_MESSAGE, last_function_call_message });
    };
}

function clearFunctionData(): Function {
    const selectedOptimizeCsFunction: ICsFunction | undefined = undefined;
    const selectedImpactCsFunction: ICsFunction | undefined = undefined;
    const selectedGraphFunction: {value: ICsFunction | undefined} = {value: undefined};
    return async(dispatch: Function) => {
        dispatch({ type: csFunctionConstants.SELECT_OPTIMIZE_CSFUNCTION, selectedOptimizeCsFunction });
        dispatch({ type: csFunctionConstants.SELECT_IMPACT_CSFUNCTION, selectedImpactCsFunction });
        dispatch({ type: csFunctionConstants.UPDATE_SELECTED_GRAPH_FUNCTION, selectedGraphFunction });
    }
}



function updateAiFuncParamAndCallFunc(param_id: string, value: any, 
    userId: string, functionId: string, functionCategory: number, showMessage: boolean, refreshDependent: boolean,
    workspaceId: string, parameters: ICsFunctionParameter[],
    functionScript: string
): Function {
    return async (dispatch: Function) => {
        dispatch(updateCsFunctionScriptRequested(userId));

        const scriptResponse = await csFunctionService.updateCsFunctionScript(functionId, functionScript);
        if (!scriptResponse.success) {
            dispatch(updateCsFunctionScriptFailed(scriptResponse.errors));
        } else {
            const csFunction = scriptResponse.data;
            dispatch(updateCsFunctionScriptSuccess(csFunction));
            if (showMessage) {
                // Define message
            }

            if (refreshDependent) {
                // TODO?!

            }
        }
    
        function updateCsFunctionScriptRequested(userId: string) {
            return { type: csFunctionConstants.UPDATE_CSFUNCTION_REQUEST, userId };
        }
        function updateCsFunctionScriptFailed(errors: string | string[] | undefined) {
            return { type: csFunctionConstants.UPDATE_CSFUNCTION_FAILURE, errors };
        }
        function updateCsFunctionScriptSuccess(functionScript: any) {
            return { type: csFunctionConstants.UPDATE_CSFUNCTION_SUCCESS, functionScript };
        }







        // some defaulValue are expected as stringified json (e.g. Multiselect)
        value = CsFunctionParameter.getDefaultValueAsString(value);
        dispatch({ type: csFunctionConstants.UPDATE_AIASSISTENT_CSFUNCTION_PARAMETER, param_id, value });


        // dispatch(updateFunctionDictRequested(userId));
        // const response = await csFunctionService.updateFunctionDict(functionId, functionDict);
        // if (!response.success) {
        //     dispatch(updateFunctionDictFailed(response.errors));
        // } else {
        //     const csFunction = response.data;
        //     dispatch(updateFunctionDictSuccess(csFunction));

        //     if (showMessage) {
        //         dispatch(alertActions.show(_t('saved', _t('function')), alertConstants.SUCCESS));
        //     }

        //     if (refreshDependent) {
        //         // TODO?!

        //     }
        // }


        dispatch(callFunctionRequested(userId));
        const responseTwo = await csFunctionService.callFunction(functionId, functionCategory, userId, workspaceId, parameters);
        if (!responseTwo.success) {
            dispatch(callFunctionFailed(responseTwo.errors));
        } else {
            const functionScript = responseTwo.data;
            dispatch(callFunctionSuccess(functionScript));
            if (showMessage) {
                dispatch(alertActions.show(_t('function_called'), alertConstants.SUCCESS));
                const csFuncUpdate: {updated: boolean} = {updated: true}
                dispatch({ type: csFunctionConstants.UPDATE_CS_FUNC_UPDATE, csFuncUpdate });
            }

            if (refreshDependent) {
                // TODO?!
            }
        }
    };

    // function updateFunctionDictRequested(userId: string) {
    //     return { type: csFunctionConstants.UPDATE_CSFUNCTIONDICT_REQUEST, userId };
    // }
    // function updateFunctionDictFailed(errors: string | string[] | undefined) {
    //     return { type: csFunctionConstants.UPDATE_CSFUNCTIONDICT_FAILURE, errors };
    // }
    // function updateFunctionDictSuccess(functionDict: any) {
    //     return { type: csFunctionConstants.UPDATE_CSFUNCTIONDICT_SUCCESS, functionDict };
    // }


    function callFunctionRequested(userId: string) {
        return { type: csFunctionConstants.CALL_CSFUNCTION_REQUEST, userId };
    }
    function callFunctionFailed(errors: string | string[] | undefined) {
        return { type: csFunctionConstants.CALL_CSFUNCTION_FAILURE, errors };
    }
    function callFunctionSuccess(functionScript: any) {
        return { type: csFunctionConstants.CALL_CSFUNCTION_SUCCESS, functionScript };
    }
}

