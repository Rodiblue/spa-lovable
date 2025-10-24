import { _t } from '../../localization';
import { IDecisionPoolObject } from '../reducers/decisionPool.reducer';
import { decisionPoolConstants } from './../actions/constants.action';
export const decisionPoolActions = {
    setDecisionPoolData, 
    updateLoading,
    updateDecisionPoolExist,
    updateDecisionPoolVisible,
    clearAllData,

    updateDecisionPoolData,
    updateDecisionPoolDataMap,
    updateFilteringDecisionPoolData,
    updateIsDecisionPoolExist,
    updateIsDataUpdating,
    updateSelectedCategory,
    updateCategories,
    // updateSelectedWorkflow,
    // updateWorkflows,
    updateIsSelectedElementsVisible,
    updateIsUnselectedElementsVisible,
    updateDataFiltering,
    updateDataInfo,
    updateElementsForRemoval,
    updateElementsForChangingStatus,
    updateElementsForAdding,
};

function updateDecisionPoolData (decisionPoolData: IDecisionPoolObject[]): Function {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    }
};

function updateDecisionPoolDataMap (decisionPoolDataMap: Map<string, IDecisionPoolObject>): Function {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA_MAP, decisionPoolDataMap});
    }
};

function updateFilteringDecisionPoolData (filteringDecisionPoolData: IDecisionPoolObject[]): Function {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_FILTERING_DECISION_POOL_DATA, filteringDecisionPoolData});
    }
};

function updateIsDecisionPoolExist (isDecisionPoolExist: boolean) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_DECISION_POOL_EXIST, isDecisionPoolExist});
    }
};

function updateIsDataUpdating (isDataUpdating: boolean) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_DATA_UPDATING, isDataUpdating});
    }
};

function updateSelectedCategory (selectedCategory: string) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_SELECTED_CATEGORY, selectedCategory});
    }
};

function updateCategories (categories: string[]) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_CATEGORIES, categories});
    }
};

// function updateSelectedWorkflow (selectedWorkflow: string) {
//     return async (dispatch: Function) => {
//         dispatch({type: decisionPoolConstants.UPDATE_SELECTED_WORKFLOW, selectedWorkflow});
//     }
// };

// function updateWorkflows (workflows: string[]) {
//     return async (dispatch: Function) => {
//         dispatch({type: decisionPoolConstants.UPDATE_WORKFLOWS, workflows});
//     }
// };

function updateIsSelectedElementsVisible (isSelectedElementsVisible: boolean) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_SELECTED_ELEMENTS_VISIBLE, isSelectedElementsVisible});
    }
};

function updateIsUnselectedElementsVisible (isUnselectedElementsVisible: boolean) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_UNSELECTED_ELEMENTS_VISIBLE, isUnselectedElementsVisible});
    }
};

function updateDataFiltering (dataFiltering: {selectedCategory: string; isSelectedElementsVisible: boolean; isUnselectedElementsVisible: boolean;}) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DATA_FILTERING, dataFiltering});
    }
};

function updateDataInfo (dataInfo: {selectedItemsAmount: number; unselectedItemsAmount: number;}) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DATA_INFO, dataInfo});
    }
};

function updateElementsForRemoval (elementsForRemoval: IDecisionPoolObject[]) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_ELEMENTS_FOR_REMOVAL, elementsForRemoval});
    }
};

function updateElementsForChangingStatus (elementsForChangingStatus: IDecisionPoolObject[]) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_ELEMENTS_FOR_CHANGING_STATUS, elementsForChangingStatus});
    }
};

function updateElementsForAdding (elementsForAdding: {
    data: IDecisionPoolObject[],
    categoryName: string,
    elementsInCategory?: Map<string, IDecisionPoolObject>
}) {
    return {type: decisionPoolConstants.UPDATE_ELEMENTS_FOR_ADDING, elementsForAdding};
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