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



export interface IDecisionPoolState {
    decision_pool_visible: boolean;
    decision_pool_exist: boolean; 
    errors: string | string[] | undefined;
    updateOptimizeRow: {_uuid: string, funcName: string};

    loading: {load: boolean};
    update_info: {discover_data: boolean, optimize_data: boolean};
    category_name_changed: {last_name: string; new_name: string};

    decisionPoolData: IDecisionPoolObject[];
    filteringDecisionPoolData: IDecisionPoolObject[];
    isDecisionPoolExist: boolean;
    isDataUpdating: boolean;
    selectedCategory: string;
    categories: string[];
    // selectedWorkflow: string;
    // workflows: string[];
    isSelectedElementsVisible: boolean;
    isUnselectedElementsVisible: boolean;
    dataFiltering: {
        selectedCategory: string;
        isSelectedElementsVisible: boolean;
        isUnselectedElementsVisible: boolean;
    };
    dataInfo: {selectedItemsAmount: number; unselectedItemsAmount: number;};
    elementsForRemoval: IDecisionPoolObject[];
    elementsForChangingStatus: IDecisionPoolObject[];
    elementsForAdding: {
        data: IDecisionPoolObject[],
        categoryName: string,
        elementsInCategory?: Map<string, IDecisionPoolObject>
    };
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
    filteringDecisionPoolData: [],
    isDecisionPoolExist: false,
    isDataUpdating: false,
    selectedCategory: '',
    categories: [],
    // selectedWorkflow: '',
    // workflows: [],
    isSelectedElementsVisible: true,
    isUnselectedElementsVisible: true,
    dataFiltering: {
        selectedCategory: '',
        isSelectedElementsVisible: true,
        isUnselectedElementsVisible: true,
    },
    dataInfo: {selectedItemsAmount: 0, unselectedItemsAmount: 0},
    elementsForRemoval: [],
    elementsForChangingStatus: [],
    elementsForAdding: {
        data: [],
        categoryName: '',
        elementsInCategory: undefined
    },
};

// Werte im State ändern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function decisionPool(state = initialState, action: any) {

    switch (action.type) {
        case decisionPoolConstants.UPDATE_DECISION_POOL_DATA:
            return {...state, decisionPoolData: action.decisionPoolData};
        case decisionPoolConstants.UPDATE_FILTERING_DECISION_POOL_DATA:
            return {...state, filteringDecisionPoolData: action.filteringDecisionPoolData};
        case decisionPoolConstants.UPDATE_IS_DECISION_POOL_EXIST:
            return {...state, isDecisionPoolExist: action.isDecisionPoolExist};
        case decisionPoolConstants.UPDATE_IS_DATA_UPDATING:
            return {...state, isDataUpdating: action.isDataUpdating};
        case decisionPoolConstants.UPDATE_SELECTED_CATEGORY:
            return {...state, selectedCategory: action.selectedCategory};
        case decisionPoolConstants.UPDATE_CATEGORIES:
            return {...state, categories: action.categories};
        // case decisionPoolConstants.UPDATE_SELECTED_WORKFLOW:
        //     return {...state, selectedWorkflow: action.selectedWorkflow};
        // case decisionPoolConstants.UPDATE_WORKFLOWS:
        //     return {...state, workflows: action.workflows};
        case decisionPoolConstants.UPDATE_IS_SELECTED_ELEMENTS_VISIBLE:
            return {...state, isSelectedElementsVisible: action.isSelectedElementsVisible};
        case decisionPoolConstants.UPDATE_IS_UNSELECTED_ELEMENTS_VISIBLE:
            return {...state, isUnselectedElementsVisible: action.isUnselectedElementsVisible};
        case decisionPoolConstants.UPDATE_DATA_FILTERING:
            return {...state, dataFiltering: action.dataFiltering};
        case decisionPoolConstants.UPDATE_DATA_INFO:
            return {...state, dataInfo: action.dataInfo};
        case decisionPoolConstants.UPDATE_ELEMENTS_FOR_REMOVAL:
            return {...state, elementsForRemoval: action.elementsForRemoval};
        case decisionPoolConstants.UPDATE_ELEMENTS_FOR_CHANGING_STATUS:
            return {...state, elementsForChangingStatus: action.elementsForChangingStatus};
        case decisionPoolConstants.UPDATE_ELEMENTS_FOR_ADDING:
            return {...state, elementsForAdding: action.elementsForAdding};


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