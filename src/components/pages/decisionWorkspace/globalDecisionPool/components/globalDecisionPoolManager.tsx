import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/reducers';
import { IWorkspace } from '../../../../../models';
import { IDecisionPoolObject, IDecisionPoolState } from '../../../../../redux/reducers/decisionPool.reducer';
import { dataService } from '../../../../../services';
import { decisionPoolConstants } from '../../../../../redux/actions';

interface IGlobalDecisionPoolManagerProps {};

export const GlobalDecisionPoolManager: React.FC<IGlobalDecisionPoolManagerProps> = () => {
    // REDUX
    const dispatch = useDispatch();
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const updateDecisionPoolData = (decisionPoolData: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_DATA, decisionPoolData});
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
    const selectedWorkflow: string = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).selectedWorkflow);
    const updateSelectedWorkflow = (selectedWorkflow: string) => {
        dispatch({type: decisionPoolConstants.UPDATE_SELECTED_WORKFLOW, selectedWorkflow});
    };
    // const workflows: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).workflows);
    const updateWorkflows = (workflows: string[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_WORKFLOWS, workflows});
    };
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
    const isDecisionPoolDataChanged: Object = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDecisionPoolDataChanged);
    // STATE
    //

    const changingStatusInDecisionPoolData = async () => {
        if (selectedWorkspace !== undefined) {
            updateIsDataUpdating(true);
            await dataService.updateUserdatabaseDataRows(selectedWorkspace.id, 'decision_pool', elementsForChangingStatus);
            getTableDecisionPoolTable(true);
        };
    };

    React.useEffect(() => {
        if (!isDataUpdating) {
            changingStatusInDecisionPoolData();
        }
    }, [elementsForChangingStatus]);

    const deleteDecisionPoolData = async () => {
        if (selectedWorkspace !== undefined) {
            updateIsDataUpdating(true);
            let decision_pool_elements: string[] = [];
            elementsForRemoval.forEach((decisionPoolObject: IDecisionPoolObject) => {
                decision_pool_elements.push(decisionPoolObject._uuid);
            });
            await dataService.deleteUserdatabaseDataRows(selectedWorkspace.id, 'decision_pool', decision_pool_elements);
            getTableDecisionPoolTable(true);
        }
    };

    React.useEffect(() => {
        if (!isDataUpdating) {
            deleteDecisionPoolData();
        }
    }, [elementsForRemoval]);

    const getTableDecisionPoolTable = async (isUpdateContinues?: boolean) => {
            updateIsDecisionPoolExist(false);
        if (selectedWorkspace !== undefined && (!isDataUpdating || isUpdateContinues)) {
            updateIsDecisionPoolExist(true);
            updateIsDataUpdating(true);
            updateIsSelectedElementsVisible(true);
            updateIsUnselectedElementsVisible(true);
            if (!isUpdateContinues) {
                updateFilteringDecisionPoolData([]);
            }
            updateDecisionPoolData([]);
            const newDecisionPoolData: IDecisionPoolObject[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'decision_pool');
            updateDecisionPoolData(newDecisionPoolData);
            const newWorkflows: string[] = Array.from(new Set(newDecisionPoolData.map(item => item.basket_id))).sort();
            let newSelectedWorkflow: string = '';
            const isNewSelectedWorkflowInWorkflowsList: boolean = newWorkflows.includes(selectedWorkflow);
            if (isNewSelectedWorkflowInWorkflowsList) {
                newSelectedWorkflow = selectedWorkflow;
            }
            else if (newWorkflows.length > 0 && !isNewSelectedWorkflowInWorkflowsList) {
                newSelectedWorkflow = newWorkflows[0];
            };
            updateSelectedWorkflow(newSelectedWorkflow);
            if (newSelectedWorkflow === selectedWorkflow) {
                onSelectedWorkflowChange();
            }
            updateWorkflows(newWorkflows);
        }
    };

    const onSelectedWorkflowChange = () => {
        const newCategoriesSet: Set<string> = new Set();
        decisionPoolData.forEach((item: IDecisionPoolObject) => {
            if (item.basket_id === selectedWorkflow) {
                newCategoriesSet.add(item.category);
            }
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
    };

    React.useEffect(() => {
        onSelectedWorkflowChange();
    }, [selectedWorkflow]);

    React.useEffect(() => {
        updateIsDataUpdating(true);
        const newDataInfo: {selectedItemsAmount: number; unselectedItemsAmount: number;} = {selectedItemsAmount: 0, unselectedItemsAmount: 0};
        const newFilteringDecisionPoolData: IDecisionPoolObject[] = [];
        decisionPoolData.forEach((item: IDecisionPoolObject) => {
            if (item.category !== dataFiltering.selectedCategory || dataFiltering.selectedCategory === '') {
                return;
            };
            if (item.basket_id !== selectedWorkflow || selectedWorkflow === '') {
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
    }, [dataFiltering]);

    React.useEffect(() => {
        getTableDecisionPoolTable();
    }, [selectedWorkspace, isDecisionPoolDataChanged]);

    return (
        <></>
    );
}
        