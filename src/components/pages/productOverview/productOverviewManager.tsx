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
    const selectedCategories: Set<string> = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedCategories);
    const updateSelectedCategories = (new_selected_categories: Set<string>) => {
        dispatch(productOverviewActions.updateSelectedCategories(new_selected_categories));
    };
    const filteringProductOverviewData: Object[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).filteringProductOverviewData);
    const updateFilteringProductOverviewData = (new_filtering_product_overview_data: Object[]) => {
        dispatch(productOverviewActions.updateFilteringProductOverviewData(new_filtering_product_overview_data));
    };
    // Decision Pool
    const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).decisionPoolDataMap);
    const categories: string[] = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).categories);
    const isLoadingInDecisionPool: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDataUpdating);
    const updateIsLoadingInDecisionPool = (is_loading: boolean) => {
        const isDataUpdating: boolean = is_loading;
        dispatch({type: decisionPoolConstants.UPDATE_IS_DATA_UPDATING, isDataUpdating});
    };
    // STATE
    const [dataInfo] = React.useState<{
        lastSelectedWorkspace: IWorkspace | undefined
    }>({
        lastSelectedWorkspace: undefined
    });

    // METHODS

    const refreshProductOverviewData = async () => {
        if (!isNeedDataRefresh
            && isLoadingInProductOverview
            && isLoadingInDecisionPool) {
            return null;
        }
        updateIsLoadingInProductOverview(true);
        updateIsNeedDataRefresh(false);
        const newSelectedCategories: Set<string> = new Set();
        categories.forEach((category: string) => {
            if (selectedCategories.has(category)) {
                newSelectedCategories.add(category);
            }
        });
        updateSelectedCategories(newSelectedCategories);
        const newFilteringProductOverviewData: Object[] = [];
        decisionPoolData.forEach((item: IDecisionPoolObject) => {
            if (newSelectedCategories.size === 0 || newSelectedCategories.has(item.category)) {
                newFilteringProductOverviewData.push(item);
            }
        });
        updateFilteringProductOverviewData(newFilteringProductOverviewData);
        // END
        updateIsLoadingInProductOverview(false);
    };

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
        updateSelectedCategories(new Set());
        const newProductOverviewData: Object[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'decision_pool');
        updateProductOverviewData(newProductOverviewData);
        const newFilteringProductOverviewData: Object[] = newProductOverviewData;
        // newProductOverviewData.forEach((item: any) => {
        //     if (selectedCategories.size === 0 || selectedCategories.has(item.category)) {
        //         newFilteringProductOverviewData.push(item);
        //     }
        // });
        updateFilteringProductOverviewData(newFilteringProductOverviewData);
        updateIsLoadingInProductOverview(false);
    };

    React.useEffect(() => {
        createDataForProductOverviewManager();
    }, [selectedWorkspace, isLoadingInProductOverview]);

    React.useEffect(() => {
        refreshProductOverviewData();
    }, [isLoadingInProductOverview, isNeedDataRefresh, isLoadingInDecisionPool]);

    React.useEffect(() => {
        updateIsNeedDataRefresh(true);
    }, [decisionPoolData]);

    return (<></>);
};