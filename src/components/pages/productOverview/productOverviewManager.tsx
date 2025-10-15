import React, { Dispatch } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/reducers';
import { IProductOverviewState } from '../../../redux/reducers/productOverview.reducer';
import { UnknownAction } from '@reduxjs/toolkit';
import { productOverviewActions } from '../../../redux/actions';
import { dataService } from '../../../services';
import { IWorkspace } from '../../../models';

interface IProductOverviewManagerProps {};

export const ProductOverviewManager: React.FC<IProductOverviewManagerProps> = () => {
    // REDUX
    const dispatch: Dispatch<UnknownAction> = useDispatch();
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    // Product Overview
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
    // const filteringProductOverviewData: Object[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).filteringProductOverviewData);
    const updateFilteringProductOverviewData = (new_filtering_product_overview_data: Object[]) => {
        dispatch(productOverviewActions.updateFilteringProductOverviewData(new_filtering_product_overview_data));
    };
    const allTableColumns: string[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).allTableColumns);
    const updateAllTableColumns = (all_table_columns: string[]) => {
        dispatch(productOverviewActions.updateAllTableColumns(all_table_columns));
    };
    // Decision Pool
    // const decisionPoolData: IDecisionPoolObject[] = useSelector((state: RootState) => state.decisionPool.decisionPoolData);
    // const decisionPoolDataMap: Map<string, IDecisionPoolObject> = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).decisionPoolDataMap);
    // const isLoadingInDecisionPool: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDataUpdating);
    // const updateIsLoadingInDecisionPool = (is_loading: boolean) => {
    //     const isDataUpdating: boolean = is_loading;
    //     dispatch({type: decisionPoolConstants.UPDATE_IS_DATA_UPDATING, isDataUpdating});
    // };
    // const allFamilies: string[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).allFamilies);
    const updateAllFamilies = (new_all_families: string[]) => {
        dispatch(productOverviewActions.updateAllFamilies(new_all_families));
    };
    // STATE
    const [dataInfo] = React.useState<{
        lastSelectedWorkspace: IWorkspace | undefined,
        lastSelectedFamilies: Set<string>;
    }>({
        lastSelectedWorkspace: undefined,
        lastSelectedFamilies: new Set(),
    });

    // METHODS

    const refreshProductOverviewDataAfterSelectedFamiliesChange = async () => {
        if (!isLoadingInProductOverview
            && dataInfo.lastSelectedFamilies !== selectedFamilies
            && selectedWorkspace !== undefined
        )
        { 
            updateIsLoadingInProductOverview(true);
            dataInfo.lastSelectedFamilies = selectedFamilies;
            const newFilteringProductOverviewData: any[] = [];
            productOverviewData.forEach((item: any) => { // NEED TO CHANGE <>
                if (selectedFamilies.size === 0 || selectedFamilies.has(item.category)) {
                    newFilteringProductOverviewData.push(item);
                }
            });
            updateFilteringProductOverviewData(newFilteringProductOverviewData);
            updateIsLoadingInProductOverview(false);
        }
    };

    const createDataForProductOverviewManager = async () => {
        if (dataInfo.lastSelectedWorkspace === selectedWorkspace
            || selectedWorkspace === undefined
            || isLoadingInProductOverview
        ) {
            return null;
        }
        updateIsLoadingInProductOverview(true);
        dataInfo.lastSelectedWorkspace = selectedWorkspace;
        updateSelectedFamilies(new Set());
        const newProductOverviewData: Object[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'decision_pool');
        updateProductOverviewData(newProductOverviewData);
        const newAllFamiliesSet: Set<string> = new Set();
        newProductOverviewData.forEach((item: any) => {
            if (item.category) { // FIX +++
                newAllFamiliesSet.add(item.category);
            }
        });
        // looking for table columns
        let newAllTableColumns: string[] = [];
        if (newProductOverviewData.length > 0) {
            newAllTableColumns = Object.keys(newProductOverviewData[0]);
        }
        updateAllTableColumns(newAllTableColumns);
        //
        const newAllFamilies: string[] = Array.from(newAllFamiliesSet);
        updateAllFamilies(newAllFamilies);
        const newFilteringProductOverviewData: Object[] = newProductOverviewData;
        updateFilteringProductOverviewData(newFilteringProductOverviewData);
        updateIsLoadingInProductOverview(false);
    };

    React.useEffect(() => {
        createDataForProductOverviewManager();
    }, [selectedWorkspace, isLoadingInProductOverview]);

    React.useEffect(() => {
        refreshProductOverviewDataAfterSelectedFamiliesChange();
    }, [selectedFamilies, isLoadingInProductOverview]);

    return (<></>);
};