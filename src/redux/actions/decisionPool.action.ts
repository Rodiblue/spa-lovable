import { _t } from '../../localization';
import { IDecisionPoolObject } from '../reducers/decisionPool.reducer';
import { decisionPoolConstants } from './../actions/constants.action';
export const decisionPoolActions = {
    setDecisionPoolData, 
    updateLoading,
    updateDecisionPoolData,
    updateDecisionPoolExist,
    updateDecisionPoolVisible,
    clearAllData,
};

/**
 *
 * @param {IDecisionPoolObject} decisionPoolDiscoverData
 * @param {IDecisionPoolObject} decisionPoolOptimizeData
 * @returns {Function} Async action func
 */
 function updateDecisionPoolData (decisionPoolDiscoverData: IDecisionPoolObject[], decisionPoolOptimizeData: IDecisionPoolObject[]): Function {
    return async (dispatch: Function) => {
        let data: IDecisionPoolObject[] = [];

        data = decisionPoolDiscoverData.concat(decisionPoolOptimizeData);

        dispatch(updateDecisionPoolData(data));
    }

    function updateDecisionPoolData (data: IDecisionPoolObject[]) {
        return {type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, data};
    };
};

function setDecisionPoolData (decisionPoolData: IDecisionPoolObject[])  {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    }
};

export function updateLoading (loading: {load: boolean}) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_LOADING, loading});
    }
};

function updateDecisionPoolExist (decision_pool_exist: boolean) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_EXIST, decision_pool_exist});
    }
};

export function updateDecisionPoolVisible (decision_pool_visible: boolean) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_VISIBLE, decision_pool_visible});
    }
};

function clearAllData () {
    const clearAll: boolean = true;
    return async(dispatch: Function) => {
        dispatch({type: decisionPoolConstants.CLEAR_ALL_DATA, clearAll});
    }
};