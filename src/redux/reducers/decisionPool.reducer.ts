import {  } from '../../models';
import { decisionPoolConstants } from './../actions/constants.action';

export interface IDecisionPoolObject {
    _uuid: string;
    basket_id: string;
    object_id: string;
    entity: string;
    source: string;
    category: string;
    main_entity: string;
    impact: string;
}

export interface IChategoryNameChanged {
    last_name: string;
    new_name: string;
}

export interface IElementsChanged {
    
}



interface IDecisionPoolState {
    decision_pool_visible: boolean;
    decision_pool_exist: boolean; 
    errors: string | string[] | undefined;
    updateOptimizeRow: {_uuid: string, funcName: string};

    loading: {load: boolean};
    update_info: {discover_data: boolean, optimize_data: boolean};
    category_name_changed: {last_name: string; new_name: string};

    decisionPoolData: IDecisionPoolObject[];
    isDecisionPoolExist: boolean;
    isDataUpdating: boolean;
    selectedCategory: string;
    selectedWorkflow: string;
    isSelectedElementsVisible: boolean;
    isUnselectedElementsVisible: boolean;
}

const initialState: IDecisionPoolState = {
    decision_pool_visible: false,
    decision_pool_exist: false,
    errors: undefined,
    updateOptimizeRow: {_uuid: '', funcName: ''},

    update_info: {discover_data: false, optimize_data: false},
    loading: {load: false},
    category_name_changed: {last_name: '', new_name: ''},

    decisionPoolData: [],
    isDecisionPoolExist: false,
    isDataUpdating: false,
    selectedCategory: '',
    selectedWorkflow: '',
    isSelectedElementsVisible: true,
    isUnselectedElementsVisible: true,
};

// Werte im State ändern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function decisionPool(state = initialState, action: any) {

    switch (action.type) {
        case decisionPoolConstants.UPDATE_DECISION_POOL_DATA:
            return {...state, decisionPoolData: action.decisionPoolData};



        // CHANGE DECISION_POOL DATA
        
        // CHANGE CATEGORY_NAME_CHANGED
        case decisionPoolConstants.CATEGORY_NAME_CHANGED:
            return {...state, category_name_changed: action.category_name_changed};
        case decisionPoolConstants.UPDATE_LOADING:
            return {...state, loading: action.loading};
        case decisionPoolConstants.UPDATE_DECISION_POOL_EXIST:
            return {...state, decision_pool_exist: action.decision_pool_exist};
        case decisionPoolConstants.UPDATE_DECISION_POOL_VISIBLE:
            return {...state, decision_pool_visible: action.decision_pool_visible};
        case decisionPoolConstants.CLEAR_ALL_DATA:
            return {
                decision_pool_visible: false,
                decision_pool_exist: false,
                decisionPoolData: [],
                errors: undefined,
                updateOptimizeRow: {_uuid: '', funcName: ''},
            
                update_info: {discover_data: false, optimize_data: false},
                loading: {load: false},
                category_name_changed: {last_name: '', new_name: ''}
            };

        default:
            return state;
    }
}