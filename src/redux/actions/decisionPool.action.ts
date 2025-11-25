import { AnyAction, ThunkAction } from '@reduxjs/toolkit';
import { _t } from '../../localization';
import { RootState } from '../reducers';
import { IDecisionPoolObject, IDecisionPoolState } from '../reducers/decisionPool.reducer';
import { decisionPoolConstants, productOverviewConstants } from './../actions/constants.action';
import { dataService } from '../../services';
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
    updateIsSelectedElementsVisible,
    updateIsUnselectedElementsVisible,
    updateDataFiltering,
    updateDataInfo,
    updateElementsForRemoval,
    updateElementsForChangingStatus,
    updateElementsForAdding,
    // THUNK
    addElementsInDecisionPoolFromProductOverview,
    updateDecisionPoolManagerData,
};

function updateDecisionPoolData (decisionPoolData: IDecisionPoolObject[]) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    }
};

function updateDecisionPoolDataMap (decisionPoolDataMap: Map<string, IDecisionPoolObject>) {
    return async (dispatch: Function) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA_MAP, decisionPoolDataMap});
    }
};

function updateFilteringDecisionPoolData (filteringDecisionPoolData: IDecisionPoolObject[]) {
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

// THUNK

function onDataFilteringChange (decision_pool_data?: IDecisionPoolObject[]): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        const decisionPoolState: IDecisionPoolState = (state.decisionPool as IDecisionPoolState);
        dispatch(updateIsDataUpdating(true));
        let newDecisionPoolData: IDecisionPoolObject[] = decisionPoolState.decisionPoolData;
        if (decision_pool_data) {
            newDecisionPoolData = decision_pool_data;
        }
        const newDataInfo: {selectedItemsAmount: number; unselectedItemsAmount: number;} = {selectedItemsAmount: 0, unselectedItemsAmount: 0};
        const newFilteringDecisionPoolData: IDecisionPoolObject[] = [];
        newDecisionPoolData.forEach((item: IDecisionPoolObject) => {
            if (item.category !== decisionPoolState.dataFiltering.selectedCategory || decisionPoolState.dataFiltering.selectedCategory === '') {
                return;
            };
            if (item.impact === 'true') {
                newDataInfo.selectedItemsAmount = ++newDataInfo.selectedItemsAmount;
            }
            else {
                newDataInfo.unselectedItemsAmount = ++newDataInfo.unselectedItemsAmount;
            }
            if (!decisionPoolState.dataFiltering.isSelectedElementsVisible && item.impact === 'true') {
                return;
            };
            if (!decisionPoolState.dataFiltering.isUnselectedElementsVisible && item.impact === 'false') {
                return;
            };
            newFilteringDecisionPoolData.push(item);
        });
        dispatch(updateDataInfo(newDataInfo));
        dispatch(updateFilteringDecisionPoolData(newFilteringDecisionPoolData));
        dispatch(updateIsDataUpdating(false));
    };
};

function updateDecisionPoolManagerData (isUpdateContinues?: boolean): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        const decisionPoolState: IDecisionPoolState = (state.decisionPool as IDecisionPoolState);
        dispatch(updateIsDecisionPoolExist(false));
        if (state.appData.selectedWorkspace !== undefined && (!decisionPoolState.isDataUpdating || isUpdateContinues)) {
            dispatch(updateIsDecisionPoolExist(true));
            if (!decisionPoolState.isDataUpdating) {
                dispatch(updateIsDataUpdating(true));
            }
            dispatch(updateIsSelectedElementsVisible(true));
            dispatch(updateIsUnselectedElementsVisible(true));
            if (!isUpdateContinues) {
                dispatch(updateFilteringDecisionPoolData([]));
            }
            dispatch(updateDecisionPoolData([]));
            dispatch(updateDecisionPoolDataMap(new Map<string, IDecisionPoolObject>()));
            const newDecisionPoolData: IDecisionPoolObject[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, 'decision_pool');
            const newDecisionPoolDataMap: Map<string, IDecisionPoolObject> = new Map<string, IDecisionPoolObject>();
            newDecisionPoolData.forEach(item => {
                newDecisionPoolDataMap.set(item.object_id, item);
            });
            dispatch(updateDecisionPoolDataMap(newDecisionPoolDataMap));
            dispatch(updateDecisionPoolData(newDecisionPoolData));
            //
            // console.log('--LOOKING FOR CATEGORIES--')
            const newCategoriesSet: Set<string> = new Set();
            newDecisionPoolData.forEach((item: IDecisionPoolObject) => {
                newCategoriesSet.add(item.category);
            });
            const newCategories: string[] = Array.from(newCategoriesSet);
            dispatch(updateCategories(newCategories));
            let newSelectedCategory: string = '';
            const isNewSelectedCategoryInCategoriesList: boolean = newCategories.includes(decisionPoolState.selectedCategory);
            if (isNewSelectedCategoryInCategoriesList) {
                newSelectedCategory = decisionPoolState.selectedCategory
            }
            else if (newCategories.length > 0 && !isNewSelectedCategoryInCategoriesList) {
                newSelectedCategory = newCategories[0];
            };
            dispatch(updateSelectedCategory(newSelectedCategory));
            updateDataFiltering({selectedCategory: newSelectedCategory, isSelectedElementsVisible: decisionPoolState.isSelectedElementsVisible, isUnselectedElementsVisible: decisionPoolState.isUnselectedElementsVisible});
            // END
            dispatch(onDataFilteringChange(newDecisionPoolData));
        }
    };
};

function addElementsInDecisionPoolFromProductOverview (selected_category: string): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        const decisionPoolState: IDecisionPoolState = (state.decisionPool as IDecisionPoolState);
        if ((state.decisionPool as IDecisionPoolState).isDataUpdating || selected_category === '') return;
        dispatch(decisionPoolActions.updateIsDataUpdating(true));
        const productOverviewSelectedElements: {productOverview: any[]; productOverviewFamily: any[];} = {productOverview: state.productOverview.selectedElements.productOverview, productOverviewFamily: state.productOverview.selectedElements.productOverviewFamily};
        const elementsForAdding: any[] = [];
        productOverviewSelectedElements.productOverview.forEach((item: any) => {
            if (!decisionPoolState.decisionPoolDataMap.has(item.product_id)) {
                elementsForAdding.push(
                    {
                        basket_id: `${productOverviewConstants.PRDUCT_OVERVIEW_FUNCTION}   Product Overview`,
                        object_id: item.product_id,
                        entity: 'product',
                        source: 'product-overview',
                        category: selected_category,
                        main_entity: '',
                        impact: 'false',
                        decision_category_state: 'Pending',
                        decision_item_state: 'Pending',
                    }
                );
            }
        });
        productOverviewSelectedElements.productOverviewFamily.forEach((item: any) => {
            if (!decisionPoolState.decisionPoolDataMap.has(item.product_family_id)) {
                elementsForAdding.push(
                    {
                        basket_id: `${productOverviewConstants.PRDUCT_OVERVIEW_FUNCTION}   Product Overview`,
                        object_id: item.product_family_id,
                        entity: 'product',
                        source: 'product-overview',
                        category: selected_category,
                        main_entity: '',
                        impact: 'false',
                        decision_category_state: 'Pending',
                        decision_item_state: 'Pending',
                    }
                );
            }
        });
        await dataService.insertUserdatabaseDataRows(state.appData.selectedWorkspace.id, 'decision_pool', elementsForAdding);
        dispatch(decisionPoolActions.updateDecisionPoolManagerData(true));
    };
};