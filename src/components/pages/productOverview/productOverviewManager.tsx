import React, { Dispatch } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/reducers';
import { IProductOverviewState } from '../../../redux/reducers/productOverview.reducer';
import { UnknownAction } from '@reduxjs/toolkit';
import { decisionPoolConstants, productOverviewActions } from '../../../redux/actions';
import { IDecisionPoolObject, IDecisionPoolState } from '../../../redux/reducers/decisionPool.reducer';
import { dataService } from '../../../services';
import { IWorkspace } from '../../../models';

interface IProductOverviewManagerProps {};

export const ProductOverviewManager: React.FC<IProductOverviewManagerProps> = () => {
    // REDUX
    const dispatch: Dispatch<UnknownAction> = useDispatch();
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    // Product Overview
    const isNeedDataRefresh: boolean = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).isNeedDataRefresh);
    const updateIsNeedDataRefresh = (is_need_data_refresh: boolean) => {
        dispatch(productOverviewActions.updateIsNeedDataRefresh(is_need_data_refresh));
    };
    const isLoadingInProductOverview: boolean = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).isLoading);
    const updateIsLoadingInProductOverview = (is_loading: boolean) => {
        dispatch(productOverviewActions.updateIsLoading(is_loading));
    };
    const productOverviewData: Object[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).productOverviewData);
    const updateProductOverviewData = (new_product_overview_data: Object[]) => {
        dispatch(productOverviewActions.updateProductOverviewData(new_product_overview_data));
    };
    const selectedFamilies: Set<string> = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedFamilies);
    const updateSelectedFamilies = (new_selected_families: Set<string>) => {
        dispatch(productOverviewActions.updateSelectedFamilies(new_selected_families));
    };
    const filteringProductOverviewData: Object[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).filteringProductOverviewData);
    const updateFilteringProductOverviewData = (new_filtering_product_overview_data: Object[]) => {
        dispatch(productOverviewActions.updateFilteringProductOverviewData(new_filtering_product_overview_data));
    };
    const elementsToChangeSelectedFamilies: Set<string> = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).elementsToChangeSelectedFamilies);
    const updateElementsToChangeSelectedFamilies = (new_elements_to_change_selected_families: Set<string>) => {
        dispatch(productOverviewActions.updateElementsToChangeSelectedFamilies(new_elements_to_change_selected_families));
    };
    // Decision Pool
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).decisionPoolDataMap);
    const isLoadingInDecisionPool: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDataUpdating);
    const updateIsLoadingInDecisionPool = (is_loading: boolean) => {
        const isDataUpdating: boolean = is_loading;
        dispatch({type: decisionPoolConstants.UPDATE_IS_DATA_UPDATING, isDataUpdating});
    };
    const allFamilies: string[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).allFamilies);
    const updateAllFamilies = (new_all_families: string[]) => {
        dispatch(productOverviewActions.updateAllFamilies(new_all_families));
    };
    // STATE
    const [dataInfo] = React.useState<{
        lastSelectedWorkspace: IWorkspace | undefined
    }>({
        lastSelectedWorkspace: undefined
    });

    // METHODS

    const refreshProductOverviewDataAfterSelectedFamiliesChange = async () => {
        if (isLoadingInProductOverview
            || elementsToChangeSelectedFamilies.size === 0) {
            return null;
        }
        updateIsLoadingInProductOverview(true);
        const newSelectedFamilies: Set<string> = new Set(elementsToChangeSelectedFamilies);
        updateSelectedFamilies(newSelectedFamilies);
        updateElementsToChangeSelectedFamilies(new Set());
        const newFilteringProductOverviewData: Object[] = [];
        decisionPoolData.forEach((item: IDecisionPoolObject) => {
            if (newSelectedFamilies.size === 0 || newSelectedFamilies.has(item.category)) {
                newFilteringProductOverviewData.push(item);
            }
        });
        updateFilteringProductOverviewData(newFilteringProductOverviewData);
        // END
        updateIsLoadingInProductOverview(false);
    };

    // const refreshProductOverviewData = async () => {
    //     if (!isNeedDataRefresh
    //         && isLoadingInProductOverview
    //         && isLoadingInDecisionPool) {
    //         return null;
    //     }
    //     updateIsLoadingInProductOverview(true);
    //     updateIsNeedDataRefresh(false);
    //     const newFilteringProductOverviewData: Object[] = [];
    //     decisionPoolData.forEach((item: IDecisionPoolObject) => {
    //         if (newSelectedFamilies.size === 0 || newSelectedFamilies.has(item.category)) {
    //             newFilteringProductOverviewData.push(item);
    //         }
    //     });
    //     updateFilteringProductOverviewData(newFilteringProductOverviewData);
    //     updateIsLoadingInProductOverview(false);
    // };

    const createDataForProductOverviewManager = async () => {
        if (dataInfo.lastSelectedWorkspace === selectedWorkspace
            || selectedWorkspace === undefined
            || isLoadingInProductOverview
        ) {
            return null;
        }
        updateIsLoadingInProductOverview(true);
        updateIsNeedDataRefresh(false);
        dataInfo.lastSelectedWorkspace = selectedWorkspace;
        updateAllFamilies([]);
        updateSelectedFamilies(new Set());
        const newProductOverviewData: Object[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'decision_pool');
        updateProductOverviewData(newProductOverviewData);
        const newFilteringProductOverviewData: Object[] = newProductOverviewData;
        updateFilteringProductOverviewData(newFilteringProductOverviewData);
        updateIsLoadingInProductOverview(false);
    };

    React.useEffect(() => {
        refreshProductOverviewDataAfterSelectedFamiliesChange();
    }, [elementsToChangeSelectedFamilies, isLoadingInProductOverview]);

    React.useEffect(() => {
        createDataForProductOverviewManager();
    }, [selectedWorkspace, isLoadingInProductOverview]);

    // React.useEffect(() => {
    //     refreshProductOverviewData();
    // }, [isLoadingInProductOverview, isNeedDataRefresh, isLoadingInDecisionPool]);

    React.useEffect(() => {
        updateIsNeedDataRefresh(true);
    }, [decisionPoolData]);

    return (<></>);
};