import React, { Dispatch } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/reducers';
import { IProductOverviewManagerFunctions, IProductOverviewState } from '../../../redux/reducers/productOverview.reducer';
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
    const productOverviewDataTable: Object[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).productOverviewDataTable);
    const updateProductOverviewDataTable = (new_product_overview_data_table: Object[]) => {
        dispatch(productOverviewActions.updateProductOverviewDataTable(new_product_overview_data_table));
    };
    const selectedFamilies: Set<string> = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedFamilies);
    const updateSelectedFamilies = (new_selected_families: Set<string>) => {
        dispatch(productOverviewActions.updateSelectedFamilies(new_selected_families));
    };
    const filteringProductOverviewDataTable: Object[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).filteringProductOverviewDataTable);
    const updateFilteringProductOverviewDataTable = (new_filtering_product_overview_data_table: Object[]) => {
        dispatch(productOverviewActions.updateFilteringProductOverviewDataTable(new_filtering_product_overview_data_table));
    };
    // const allTableColumns: string[] = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).allTableColumns);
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
    // const userdatabase = useSelector((state: RootState) => state.userdatabase.db);
    const productOverviewManagerFunctions: IProductOverviewManagerFunctions = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).productOverviewManagerFunctions);
    // STATE
    const [dataInfo] = React.useState<{
        lastSelectedWorkspace: IWorkspace | undefined,
        lastSelectedFamilies: Set<string>;
    }>({
        lastSelectedWorkspace: undefined,
        lastSelectedFamilies: new Set(),
    });

    // METHODS

    const exportDataToCsvFile = async () => {
        if (!isLoadingInProductOverview && filteringProductOverviewDataTable.length !== 0) {
            let exportData: string | string[] = [];
            const headerRow: string[] = [];
            Object.keys(filteringProductOverviewDataTable[0]).forEach((key: any, index: number) => {
                if (index !== 6) {
                    headerRow.push(key);
                }
            });
            exportData.push(headerRow.join(','));
            for (const row of filteringProductOverviewDataTable) {
                const newRow: string[] = [];
                Object.values(row).forEach((value: any, index: number) => {
                    if (index !== 6) {
                        newRow.push(value);
                    }
                });
                exportData.push(newRow.join(','));
            }
            exportData = exportData.join('\n');
            const CSVFile = new Blob([exportData], { type: 'text/csv' });
            let temp_link = document.createElement('a');
            temp_link.download = "Decision_Pool_Data.csv";
            let url = window.URL.createObjectURL(CSVFile);
            temp_link.href = url;
            temp_link.style.display = "none";
            document.body.appendChild(temp_link);
            temp_link.click();
            document.body.removeChild(temp_link);
        }
    };

    const changeSelectedFamilies = async (selected_families: Set<string>) => {
        if (!isLoadingInProductOverview) {
            updateIsLoadingInProductOverview(true);
            const newFilteringProductOverviewDataTable: any[] = [];
            productOverviewDataTable.forEach((item: any) => {
                if (selectedFamilies.size === 0 || selected_families.has(item.product_family_id)) {
                    newFilteringProductOverviewDataTable.push(item);
                }
            });
            updateFilteringProductOverviewDataTable(newFilteringProductOverviewDataTable);
            updateIsLoadingInProductOverview(false);
        }
    };

    const changeSelectedTableColumns = async (selected_table_columns: Set<string>) => {
        console.log(selected_table_columns);
    };

    const refreshProductOverviewDataAfterSelectedFamiliesChange = async () => {
        if (!isLoadingInProductOverview
            && dataInfo.lastSelectedFamilies !== selectedFamilies
            && selectedWorkspace !== undefined
        )
        {
            updateIsLoadingInProductOverview(true);
            dataInfo.lastSelectedFamilies = selectedFamilies;
            const newFilteringProductOverviewDataTable: any[] = [];
            productOverviewDataTable.forEach((item: any) => {
                if (selectedFamilies.size === 0 || selectedFamilies.has(item.product_family_id)) {
                    newFilteringProductOverviewDataTable.push(item);
                }
            });
            updateFilteringProductOverviewDataTable(newFilteringProductOverviewDataTable);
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
        const newProductOverviewDataTable: Object[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_1');
        updateProductOverviewDataTable(newProductOverviewDataTable);
        // TEST STATRT
        const newProductOverviewFamilyTable: Object[] = await dataService.getTableDataForWorkspace(selectedWorkspace.id, 'apdm_01810797mynr4917mynr498cmynrafb8mynr2c0f2757c9e6_2');
        console.log(newProductOverviewFamilyTable);
        // TEST END
        const newAllFamiliesSet: Set<string> = new Set();
        newProductOverviewDataTable.forEach((item: any) => {
            if (item.category) {
                newAllFamiliesSet.add(item.product_family_id);
            }
        });
        // looking for table columns
        let newAllTableColumns: string[] = [];
        if (newProductOverviewDataTable.length > 0) {
            newAllTableColumns = Object.keys(newProductOverviewDataTable[0]);
        }
        updateAllTableColumns(newAllTableColumns);
        //
        const newAllFamilies: string[] = Array.from(newAllFamiliesSet);
        updateAllFamilies(newAllFamilies);
        const newFilteringProductOverviewDataTable: Object[] = newProductOverviewDataTable;
        updateFilteringProductOverviewDataTable(newFilteringProductOverviewDataTable);
        updateIsLoadingInProductOverview(false);
    };

    React.useEffect(() => {
        createDataForProductOverviewManager();
    }, [selectedWorkspace, isLoadingInProductOverview]);

    React.useEffect(() => {
        refreshProductOverviewDataAfterSelectedFamiliesChange();
    }, [selectedFamilies, isLoadingInProductOverview]);

    React.useEffect(() => {
        productOverviewManagerFunctions.changeSelectedFamilies = changeSelectedFamilies;
        productOverviewManagerFunctions.changeSelectedTableColumns = changeSelectedTableColumns;
        productOverviewManagerFunctions.updateProductOverviewManagerData = createDataForProductOverviewManager;
        productOverviewManagerFunctions.exportDataToCsvFile = exportDataToCsvFile;
    });

    return (<></>);
};