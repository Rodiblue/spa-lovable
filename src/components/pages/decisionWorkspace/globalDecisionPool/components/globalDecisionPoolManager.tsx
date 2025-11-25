import React, { Dispatch } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/reducers';
import { IWorkspace } from '../../../../../models';
import { IDecisionPoolObject, IDecisionPoolState } from '../../../../../redux/reducers/decisionPool.reducer';
import { dataService } from '../../../../../services';
import { decisionPoolConstants } from '../../../../../redux/actions';
import { useStatsigClient } from "@statsig/react-bindings";
import { UnknownAction } from '@reduxjs/toolkit';


interface IGlobalDecisionPoolManagerProps {};

export enum EAppManagerStatus {
    NONE,
    CREATING,
    CREATED,
    ERROR
};

interface INewDecisionPoolObject {
    basket_id: string;
    object_id: string;
    entity: string;
    source: string;
    category: string;
    main_entity: string;
    impact: string;
    decision_category_state: string;
    decision_item_state: string;
};

export const GlobalDecisionPoolManager: React.FC<IGlobalDecisionPoolManagerProps> = () => {
    const { client, isLoading } = useStatsigClient();
    // REDUX
    const dispatch: Dispatch<UnknownAction> = useDispatch();
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const updateDecisionPoolData = (decisionPoolData: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
    };
    // const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector((state: RootState) => state.decisionPool.decisionPoolDataMap);
    const updateDecisionPoolDataMap = (decisionPoolDataMap: Map<string, IDecisionPoolObject>) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA_MAP, decisionPoolDataMap});
    };
    // const newFilteringDecisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).filteringDecisionPoolData);
    const updateFilteringDecisionPoolData = (filteringDecisionPoolData: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_FILTERING_DECISION_POOL_DATA, filteringDecisionPoolData});
    };
    // const isDecisionPoolExist: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDecisionPoolExist);
    const updateIsDecisionPoolExist = (isDecisionPoolExist: boolean) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_DECISION_POOL_EXIST, isDecisionPoolExist});
    };
    const isDataUpdating: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDataUpdating);
    const updateIsDataUpdating = (isDataUpdating: boolean) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_DATA_UPDATING, isDataUpdating});
    };
    const selectedCategory: string = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).selectedCategory);
    const updateSelectedCategory = (selectedCategory: string) => {
        dispatch({type: decisionPoolConstants.UPDATE_SELECTED_CATEGORY, selectedCategory});
    };
    // const categories: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).categories);
    const updateCategories = (categories: string[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_CATEGORIES, categories});
    };
    // const selectedWorkflow: string = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).selectedWorkflow);
    // const updateSelectedWorkflow = (selectedWorkflow: string) => {
    //     dispatch({type: decisionPoolConstants.UPDATE_SELECTED_WORKFLOW, selectedWorkflow});
    // };
    // const workflows: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).workflows);
    // const updateWorkflows = (workflows: string[]) => {
    //     dispatch({type: decisionPoolConstants.UPDATE_WORKFLOWS, workflows});
    // };
    const isSelectedElementsVisible: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isSelectedElementsVisible);
    const updateIsSelectedElementsVisible = (isSelectedElementsVisible: boolean) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_SELECTED_ELEMENTS_VISIBLE, isSelectedElementsVisible});
    };
    const isUnselectedElementsVisible: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isUnselectedElementsVisible);
    const updateIsUnselectedElementsVisible = (isUnselectedElementsVisible: boolean) => {
        dispatch({type: decisionPoolConstants.UPDATE_IS_UNSELECTED_ELEMENTS_VISIBLE, isUnselectedElementsVisible});
    };
    const dataFiltering: {selectedCategory: string; isSelectedElementsVisible: boolean; isUnselectedElementsVisible: boolean;} = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).dataFiltering);
    const updateDataFiltering = (dataFiltering: {selectedCategory: string; isSelectedElementsVisible: boolean; isUnselectedElementsVisible: boolean;}) => {
        dispatch({type: decisionPoolConstants.UPDATE_DATA_FILTERING, dataFiltering});
    };
    const updateDataInfo = (dataInfo: {selectedItemsAmount: number; unselectedItemsAmount: number;}) => {
        dispatch({type: decisionPoolConstants.UPDATE_DATA_INFO, dataInfo});
    };
    const elementsForRemoval: IDecisionPoolObject[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).elementsForRemoval);
    // const updateElementsForRemoval = (elementsForRemoval: IDecisionPoolObject[]) => {
    //     dispatch({type: decisionPoolConstants.UPDATE_ELEMENTS_FOR_REMOVAL, elementsForRemoval});
    // }
    const elementsForChangingStatus: IDecisionPoolObject[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).elementsForChangingStatus);
    // const updateElementsForChangingStatus = (elementsForChangingStatus: IDecisionPoolObject[]) => {
    //     dispatch({type: decisionPoolConstants.UPDATE_ELEMENTS_FOR_CHANGING_STATUS, elementsForChangingStatus});
    // }
    const elementsForAdding: {
        data: IDecisionPoolObject[],
        categoryName: string,
        elementsInCategory?: Map<string, IDecisionPoolObject>
    } = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).elementsForAdding);
    // STATE
    // const [decisionPoolManagerStatus, SetDecisionPoolManagerStatus] = React.useState<EAppManagerStatus>(EAppManagerStatus.NONE);
    // ===

    const changingStatusInDecisionPoolData = async () => {
        if (selectedWorkspace !== undefined) {
            elementsForChangingStatus.forEach((item: IDecisionPoolObject) => {
                if (item.impact === 'true') {
                    client.logEvent("change_impact_status_on_false_of_decision_pool_element", item.impact, {
                        object_id: item.object_id,
                    });
                }
                else {
                    client.logEvent("change_impact_status_on_true_of_decision_pool_element", item.impact, {
                        object_id: item.object_id,
                    });
                }
            });
            console.log(isLoading);
            updateIsDataUpdating(true);
            await dataService.updateUserdatabaseDataRows(selectedWorkspace.id, 'decision_pool', elementsForChangingStatus);
            updateDecisionPoolManagerData(true);
        };
    };

    React.useEffect(() => {
        changingStatusInDecisionPoolData();
    }, [elementsForChangingStatus]);

    const deleteElementsInDecisionPoolData = async () => {
        if (selectedWorkspace !== undefined) {
            updateIsDataUpdating(true);
            elementsForRemoval.forEach((item: IDecisionPoolObject) => {
                client.logEvent("remove_element_from_decision_pool", item.object_id, {
                    object_uuid: item._uuid,
                });
            });
            let decision_pool_elements: string[] = [];
            elementsForRemoval.forEach((decisionPoolObject: IDecisionPoolObject) => {
                decision_pool_elements.push(decisionPoolObject._uuid);
            });
            await dataService.deleteUserdatabaseDataRows(selectedWorkspace.id, 'decision_pool', decision_pool_elements);
            updateDecisionPoolManagerData(true);
        }
    };

    React.useEffect(() => {
        deleteElementsInDecisionPoolData();
    }, [elementsForRemoval]);

    const addElementsInDecisionPolData = async () => {
        if (selectedWorkspace !== undefined && elementsForAdding.data.length > 0 && elementsForAdding.categoryName !== '') {
            updateIsDataUpdating(true);
            let elements_in_category: Map<string, IDecisionPoolObject> = new Map(); 
            if (elementsForAdding.elementsInCategory) {
                elements_in_category = elementsForAdding.elementsInCategory;
            }
            else {
                const newExistingSelectedCategoryDecisionPoolData: Map<string, IDecisionPoolObject> = new Map();
                decisionPoolData.forEach((decisionPoolElement: IDecisionPoolObject) => {
                    if (decisionPoolElement.category === elementsForAdding.categoryName) {
                        newExistingSelectedCategoryDecisionPoolData.set(decisionPoolElement.object_id, decisionPoolElement);
                    }
                });
                elements_in_category = newExistingSelectedCategoryDecisionPoolData
            }
            const newElementsToAdd: INewDecisionPoolObject[] = [];
            elementsForAdding.data.forEach((element: any) => {
                if (!elements_in_category.has(element.entity_id)) {
                    newElementsToAdd.push(
                        {
                            basket_id: '9389201   Workflow-proccess',
                            object_id: element.entity_id,
                            entity: element.entity,
                            source: 'workflow-proccess',
                            category: elementsForAdding.categoryName,
                            main_entity: '',
                            impact: 'false',
                            decision_category_state: 'Pending',
                            decision_item_state: 'Pending',
                        }
                    );
                }
            });
            newElementsToAdd.forEach((item: INewDecisionPoolObject) => {
                client.logEvent("add_element_into_decision_pool", item.object_id, {
                    object_id: item.object_id,
                    category: item.category,
                    entity: item.entity,
                    source: item.source,
                    impact: item.impact,
                    main_entity: item.main_entity,
                    basket_id: item.basket_id,
                    decision_category_state: 'Pending',
                    decision_item_state: 'Pending',
                });
            });
            // const answer: any = 
            await dataService.insertUserdatabaseDataRows(selectedWorkspace!.id, 'decision_pool', newElementsToAdd);
            // console.log(answer);
            // clearing elementsForAdding
            elementsForAdding.categoryName = '';
            elementsForAdding.data = [];
            elementsForAdding.elementsInCategory = undefined;
            //
            updateDecisionPoolManagerData(true);
        };
    };

    React.useEffect(() => {
        addElementsInDecisionPolData();
    }, [elementsForAdding]);

    const onDataFilteringChange = (decision_pool_data?: IDecisionPoolObject[]) => {
        updateIsDataUpdating(true);
        let newDecisionPoolData: IDecisionPoolObject[] = decisionPoolData;
        if (decision_pool_data) {
            newDecisionPoolData = decision_pool_data;
        }
        const newDataInfo: {selectedItemsAmount: number; unselectedItemsAmount: number;} = {selectedItemsAmount: 0, unselectedItemsAmount: 0};
        const newFilteringDecisionPoolData: IDecisionPoolObject[] = [];
        newDecisionPoolData.forEach((item: IDecisionPoolObject) => {
            if (item.category !== dataFiltering.selectedCategory || dataFiltering.selectedCategory === '') {
                return;
            };
            if (item.impact === 'true') {
                newDataInfo.selectedItemsAmount = ++newDataInfo.selectedItemsAmount;
            }
            else {
                newDataInfo.unselectedItemsAmount = ++newDataInfo.unselectedItemsAmount;
            }
            if (!dataFiltering.isSelectedElementsVisible && item.impact === 'true') {
                return;
            };
            if (!dataFiltering.isUnselectedElementsVisible && item.impact === 'false') {
                return;
            };
            newFilteringDecisionPoolData.push(item);
        });
        updateDataInfo(newDataInfo);
        updateFilteringDecisionPoolData(newFilteringDecisionPoolData);
        updateIsDataUpdating(false);
    };

    const updateDecisionPoolManagerData = async (isUpdateContinues?: boolean) => {
            updateIsDecisionPoolExist(false);
        if (selectedWorkspace !== undefined && (!isDataUpdating || isUpdateContinues)) {
            updateIsDecisionPoolExist(true);
            if (!isDataUpdating) {
                updateIsDataUpdating(true);
            }
            updateIsSelectedElementsVisible(true);
            updateIsUnselectedElementsVisible(true);
            if (!isUpdateContinues) {
                updateFilteringDecisionPoolData([]);
            }
            updateDecisionPoolData([]);
            updateDecisionPoolDataMap(new Map<string, IDecisionPoolObject>());
            const newDecisionPoolData: IDecisionPoolObject[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'decision_pool');
            const newDecisionPoolDataMap: Map<string, IDecisionPoolObject> = new Map<string, IDecisionPoolObject>();
            newDecisionPoolData.forEach(item => {
                newDecisionPoolDataMap.set(item.object_id, item);
            });
            updateDecisionPoolDataMap(newDecisionPoolDataMap);
            updateDecisionPoolData(newDecisionPoolData);
            //
            // console.log('--LOOKING FOR CATEGORIES--')
            const newCategoriesSet: Set<string> = new Set();
            newDecisionPoolData.forEach((item: IDecisionPoolObject) => {
                newCategoriesSet.add(item.category);
            });
            const newCategories: string[] = Array.from(newCategoriesSet);
            updateCategories(newCategories);
            let newSelectedCategory: string = '';
            const isNewSelectedCategoryInCategoriesList: boolean = newCategories.includes(selectedCategory);
            if (isNewSelectedCategoryInCategoriesList) {
                newSelectedCategory = selectedCategory
            }
            else if (newCategories.length > 0 && !isNewSelectedCategoryInCategoriesList) {
                newSelectedCategory = newCategories[0];
            };
            updateSelectedCategory(newSelectedCategory);
            updateDataFiltering({selectedCategory: newSelectedCategory, isSelectedElementsVisible: isSelectedElementsVisible, isUnselectedElementsVisible: isUnselectedElementsVisible});
            // END
            onDataFilteringChange(newDecisionPoolData);
        }
    };

    React.useEffect(() => {
        if (selectedWorkspace) {
            onDataFilteringChange()
        }
    }, [dataFiltering]);

    React.useEffect(() => {
        updateDecisionPoolManagerData();
    }, [selectedWorkspace]);

    return (
        <></>
    );
}
        