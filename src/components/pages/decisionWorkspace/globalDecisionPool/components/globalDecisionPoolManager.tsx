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
    const newFilteringDecisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).filteringDecisionPoolData);
    const updateFilteringDecisionPoolData = (filteringDecisionPoolData: IDecisionPoolObject[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_FILTERING_DECISION_POOL_DATA, filteringDecisionPoolData});
    };
    const isDecisionPoolExist: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDecisionPoolExist);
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
    const categories: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).categories);
    const updateCategories = (categories: string[]) => {
        dispatch({type: decisionPoolConstants.UPDATE_CATEGORIES, categories});
    };
    const selectedWorkflow: string = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).selectedWorkflow);
    const updateSelectedWorkflow = (selectedWorkflow: string) => {
        dispatch({type: decisionPoolConstants.UPDATE_SELECTED_WORKFLOW, selectedWorkflow});
    };
    const workflows: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).workflows);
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
    // STATE

    const getTableDecisionPoolTable = async (selectedWorkspace: IWorkspace | undefined, desicionPoolTableName: string) => {
            updateIsDecisionPoolExist(false);
            console.log(selectedWorkspace)
            console.log(isDataUpdating)
        if (selectedWorkspace !== undefined && !isDataUpdating) {
            updateIsDecisionPoolExist(true);
            updateIsDataUpdating(true);
            updateIsSelectedElementsVisible(true);
            updateIsUnselectedElementsVisible(true);
            updateFilteringDecisionPoolData([]);
            updateDecisionPoolData([]);
            const newDecisionPoolData: IDecisionPoolObject[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, desicionPoolTableName);
            updateDecisionPoolData(newDecisionPoolData);
            const newWorkflows: string[] = Array.from(new Set(newDecisionPoolData.map(item => item.basket_id))).sort();
            let newSelectedWorkflow: string = '';
            if (newWorkflows.length > 0) {
                newSelectedWorkflow = newWorkflows[0];
            };
            console.log('-2-')
            updateSelectedWorkflow(newSelectedWorkflow);
            updateWorkflows(newWorkflows);
        }
    };

    React.useEffect(() => {
        const newCategoriesSet: Set<string> = new Set();
        decisionPoolData.forEach((item: IDecisionPoolObject) => {
            if (item.basket_id === selectedWorkflow) {
                newCategoriesSet.add(item.category);
            }
        });
        const newCategories: string[] = Array.from(newCategoriesSet);
        updateCategories(newCategories);
        let newSelectedCategory: string = '';
        if (newCategories.length > 0) {
            newSelectedCategory = newCategories[0];
        };
        updateSelectedCategory(newSelectedCategory);
        updateDataFiltering({selectedCategory: newSelectedCategory, isSelectedElementsVisible: isSelectedElementsVisible, isUnselectedElementsVisible: isUnselectedElementsVisible});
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

    // React.useEffect(() => {
    //     updateIsDataUpdating(true);
    //     const newFilteringDecisionPoolData: IDecisionPoolObject[] = [];
    //     console.log(decisionPoolData);
    //     console.log(selectedCategory);
    //     console.log(selectedWorkflow);
    //     console.log(isSelectedElementsVisible);
    //     console.log(isUnselectedElementsVisible);
    //     decisionPoolData.forEach((item: IDecisionPoolObject) => {
    //         // console.log('// index ', index);
    //         // console.log(item.category === selectedCategory ? true : false);
    //         // console.log(item.basket_id === selectedWorkflow ? true : false);
    //         // console.log(isSelectedElementsVisible && item.impact === 'true' ? true : false);
    //         // console.log(isUnselectedElementsVisible && item.impact === 'false' ? true : false);
    //         if (item.category === selectedCategory && item.basket_id === selectedWorkflow
    //             && ((isSelectedElementsVisible && item.impact === 'true')
    //                 || (isUnselectedElementsVisible && item.impact === 'false'))) {   
    //             newFilteringDecisionPoolData.push(item);
    //         }
    //     });
    //     console.log(newFilteringDecisionPoolData);
    //     updateFilteringDecisionPoolData(newFilteringDecisionPoolData);
    //     updateIsDataUpdating(false);
    // }, [selectedCategory, selectedWorkflow, decisionPoolData, isSelectedElementsVisible, isUnselectedElementsVisible]);

    React.useEffect(() => {
        console.log('START')
        getTableDecisionPoolTable(selectedWorkspace ,'decision_pool');
    }, [selectedWorkspace]);

    return (
        <></>
    );
}
        