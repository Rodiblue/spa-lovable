import { AnyAction, ThunkAction } from "@reduxjs/toolkit";
import { ICsFunctionParameter } from "../../models";
import { RootState } from "../reducers";
import { entitySheetsConstants } from "./constants.action";
import { dataService } from "../../services";
import { TEntitySheetsCategoryData } from "../reducers/entitySheets.reducer";
import { EProductOverviewContentType } from "../reducers/productOverview.reducer";
import { csFunctionActions } from "./csFunction.action";
import { FunctionAnswer } from "../reducers/csFunction.reducer";

export const entitySheetsActions = {
    updateIsPopupVisible,
    updateIsLoading,
    updateBasicInformationTable,
    updateElementId,
    updateCategoriesData,
    updateInvisibleColumnsTable,
    updateInvisibleColumns,
    updateSelectedCategory,
    updateSelectedTable,
    updateSelectedDropDown,
    updateDataTable,
    updateVisualTable,
    // THUNK
    exportDataToCsvFile,
    updateNewEntitySheetsDataStepOne,
    updateNewEntitySheetsDataStepTwo,
    updateEntitySheetsData,
    updateDataAfterDropDownChanging,
    updateDataAfterTableChanging,
    updateDataAfterCategoryChanging,
};

function updateIsPopupVisible (isPopupVisible: boolean) {
    return {type: entitySheetsConstants.UPDATE_ENTITY_SHEETS_POPUP_VISIBILITY, isPopupVisible};
};

function updateIsLoading (isLoading: boolean) {
    return {type: entitySheetsConstants.UPDATE_IS_LOADING, isLoading};
};

function updateBasicInformationTable (basicInformationTable: any[]) {
    return {type: entitySheetsConstants.UPDATE_BASIC_INFORMATION_TABLE, basicInformationTable};
};

function updateElementId (elementId: string) {
    return {type: entitySheetsConstants.UPDATE_ELEMENT_ID, elementId};
};

function updateCategoriesData (categoriesData: TEntitySheetsCategoryData) {
    return {type: entitySheetsConstants.UPDATE_CATEGORIES_DATA, categoriesData};
};

function updateIndexTable (indexTable: any[]) {
    return {type: entitySheetsConstants.UPDATE_INDEX_TABLE, indexTable};
};

function updateInvisibleColumnsTable (invisibleColumnsTable: any[]) {
    return {type: entitySheetsConstants.UPDATE_INVISIBLE_COLUMNS_TABLE, invisibleColumnsTable};
};

function updateInvisibleColumns (invisibleColumns: Set<string>) {
    return {type: entitySheetsConstants.UPDATE_INVISIBLE_COLUMNS, invisibleColumns};
};

function updateSelectedCategory (selectedCategory: string) {
    return {type: entitySheetsConstants.UPDATE_SELECTED_CATEGORY, selectedCategory};
};

function updateSelectedTable (selectedTable: string) {
    return {type: entitySheetsConstants.UPDATE_SELECTED_TABLE, selectedTable};
};

function updateSelectedDropDown (selectedDropDown: string) {
    return {type: entitySheetsConstants.UPDATE_SELECTED_DROP_DOWN, selectedDropDown};
};

function updateDataTable (dataTable: any[]) {
    return {type: entitySheetsConstants.UPDATE_DATA_TABLE, dataTable};
};

function updateVisualTable (visualTable: any[]) {
    return {type: entitySheetsConstants.UPDATE_VISUAL_TABLE, visualTable};
};

// THUNK

function exportDataToCsvFile (): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        if (!state.entitySheets.isLoading && state.entitySheets.dataTable.length !== 0) {
            dispatch(updateIsLoading(true));
            let exportData: string | string[] = [];
            const headerRow: string[] = [];
            Object.keys(state.entitySheets.dataTable[0]).forEach((key: any, index: number) => {
                if (index !== 0) {
                    headerRow.push(key);
                }
            });
            exportData.push(headerRow.join(','));
            for (const row of state.entitySheets.dataTable) {
                const newRow: string[] = [];
                Object.values(row).forEach((value: any, index: number) => {
                    if (index !== 0) {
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
            dispatch(updateIsLoading(false));
        }
    };
};

function updateNewEntitySheetsDataStepOne (element_id: string): (dispatch: any, getState: () => RootState) => Promise<void> {
    return async (dispatch: any, getState: () => RootState) => {
        const state: RootState = getState();
        if (state.entitySheets.isLoading) return;
        dispatch(updateIsPopupVisible(true));
        if (element_id === state.entitySheets.elementId) return;
        //
        dispatch(updateSelectedCategory(''));
        dispatch(updateSelectedTable(''));
        dispatch(updateSelectedDropDown(''));
        dispatch(updateDataTable([]));
        dispatch(updateVisualTable([]));
        dispatch(updateElementId(element_id));
        dispatch(updateInvisibleColumns(new Set()));
        dispatch(updateInvisibleColumnsTable([]));
        //
        dispatch(updateIsLoading(true));
        const elementType: string = state.productOverview.contentType === EProductOverviewContentType.PRODUCT_OVERVIEW ? 'dim_product' : 'dim_family_product';
        const csFunctionParameters: ICsFunctionParameter[] = [{
            id : "54b8bb09-09a8-4549-8848-132fda0072e5",
            parameterNo: 1,
            parameterGroup: 1,
            parameterName: "selected_objects",
            displayParameterName: "Select Object for Entity Sheets",
            isRequired: true,
            defaultValue: ['[{\'', element_id, '\': \'', elementType, '\'}]'].join(''),
            csFunctionParameterTypeId: 1,
            csFunctionParameterTypeType: "value_text",
            setNewId: () => {}
        }];
        dispatch(csFunctionActions.callTemplateFunction(
            20,
            state.authentication.user.id,
            state.appData.selectedWorkspace!.id,
            csFunctionParameters,
            false,
            false
        ));
    };
};

function updateNewEntitySheetsDataStepTwo (functionId: string, callAnswer: FunctionAnswer): (dispatch: any, getState: () => RootState) => Promise<void> {
    return async (dispatch: any, getState: () => RootState) => {
        const state: RootState = getState();
        if (functionId !== entitySheetsConstants.ENTITY_FUNCTION_ID) return;
        if (callAnswer === 'EVENT_FUNCTION_ERROR') {
            dispatch(updateIsLoading(false));
            return;
        }
        const changingFunctionId: string = entitySheetsConstants.ENTITY_FUNCTION_ID.split('-').join('mynr');
        // Getting => indexTable
        let basicInformationTableNameId: string = '';
        let navigationTableNameId: string = '';
        let columnsInvisibleTableNameId: string = '';
        const newIndexTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_index`);
        //
        newIndexTable.forEach((item: any) => {
            switch (item.table_label_name) {
                case 'basic_information':
                    basicInformationTableNameId = item.table_name;
                    break;
                case 'navigation':
                    navigationTableNameId = item.table_name;
                    break;
                case 'columns_invisible':
                    columnsInvisibleTableNameId = item.table_name;
                    break;
            }
        });
        dispatch(updateIndexTable(newIndexTable));
        // Getting => basicInformationTable
        const newBasicInformationTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, basicInformationTableNameId);
        // table sorting
        const sortingBasicInformationTable: any[] = newBasicInformationTable.sort((a, b) => a.order - b.order);
        dispatch(updateBasicInformationTable(sortingBasicInformationTable));
        // Getting => navigationTable
        const newNavigationTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, navigationTableNameId);
        // Getting Categories (category_name, table_name, drop_down_name)
        const newCategoriesDataMap: TEntitySheetsCategoryData = new Map();
        newNavigationTable.forEach((item: any) => {
            if (newCategoriesDataMap.has(item.navigation_label)) {
                if (newCategoriesDataMap.get(item.navigation_label)?.has(item.tab_name)) {
                    newCategoriesDataMap.get(item.navigation_label)?.get(item.tab_name)?.dropDownElementsData.set(item.drop_down, item.table_name);
                    if (item.visual_table !== null) {
                        newCategoriesDataMap.get(item.navigation_label)!.get(item.tab_name)!.visualTableName = item.visual_table;
                    }
                }
                else {
                    const dropDownElementData: {dropDownName: string; tableNameId: string} = item.drop_down !== null ? {dropDownName: item.drop_down, tableNameId: item.table_name} : {dropDownName: '', tableNameId: item.table_name};
                    const visualTableName: string = item.visual_table !== null ? item.visual_table : '';
                    newCategoriesDataMap.get(item.navigation_label)?.set(item.tab_name, {dropDownElementsData: new Map(), visualTableName: visualTableName});
                    newCategoriesDataMap.get(item.navigation_label)?.get(item.tab_name)?.dropDownElementsData.set(dropDownElementData.dropDownName, dropDownElementData.tableNameId);
                }
            }
            else {
                newCategoriesDataMap.set(item.navigation_label, new Map());
                const dropDownElementData: {dropDownName: string; tableNameId: string} = item.drop_down !== null ? {dropDownName: item.drop_down, tableNameId: item.table_name} : {dropDownName: '', tableNameId: item.table_name};
                const visualTableName: string = item.visual_table !== null ? item.visual_table : '';
                newCategoriesDataMap.get(item.navigation_label)?.set(item.tab_name, {dropDownElementsData: new Map(), visualTableName: visualTableName});
                newCategoriesDataMap.get(item.navigation_label)?.get(item.tab_name)?.dropDownElementsData.set(dropDownElementData.dropDownName, dropDownElementData.tableNameId);
            }
        });
        dispatch(updateCategoriesData(newCategoriesDataMap));
        // Second step
        if (newCategoriesDataMap.size !== 0) {
            const newSelectedCategory: string = newCategoriesDataMap.keys().next().value!;
            dispatch(updateSelectedCategory(newSelectedCategory));
            if (newCategoriesDataMap.get(newSelectedCategory)!.size !== 0) {
                const newSelectedTable: string = newCategoriesDataMap.get(newSelectedCategory)!.keys().next().value!;
                dispatch(updateSelectedTable(newSelectedTable));
                if (newCategoriesDataMap.get(newSelectedCategory)!.get(newSelectedTable)?.dropDownElementsData.size !== 0) {
                    const newSelectedDropDown: string | undefined = newCategoriesDataMap.get(newSelectedCategory)!.get(newSelectedTable)?.dropDownElementsData.keys().next().value;
                    dispatch(updateSelectedDropDown(newSelectedDropDown!));
                    // Getting dataTable
                    const dataTableNameId: string = newCategoriesDataMap.get(newSelectedCategory)!.get(newSelectedTable)!.dropDownElementsData.get(newSelectedDropDown!)!;
                    const newDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, dataTableNameId);
                    // newDataTable sorting
                    const sortingNewDataTable: any[] = newDataTable.sort((a, b) => a.position - b.position);
                    dispatch(updateDataTable(sortingNewDataTable));
                    // Getting visualTable
                    const visualTableNameId: string = newCategoriesDataMap.get(newSelectedCategory)!.get(newSelectedTable)!.visualTableName;
                    if (visualTableNameId !== '') {
                        const newVisualDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, visualTableNameId);
                        dispatch(updateVisualTable(newVisualDataTable));
                    }
                    // Getting invisibleColumnsTable
                    const newinvisibleColumnsTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, columnsInvisibleTableNameId);
                    dispatch(updateInvisibleColumnsTable(newinvisibleColumnsTable));
                    // Getting invisibleColumns
                    const newInvisibleColumns: Set<string> = new Set();
                    newinvisibleColumnsTable.forEach((item: any) => {
                        if (item.table_name === dataTableNameId) {
                            newInvisibleColumns.add(item.table_column);
                        }
                    });
                    dispatch(updateInvisibleColumns(newInvisibleColumns));
                }
            }
        }
        dispatch(updateIsLoading(false));
    };
};



function updateEntitySheetsData (): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        if (state.appData.selectedWorkspace === undefined) return;
        //
        dispatch(updateSelectedCategory(''));
        dispatch(updateSelectedTable(''));
        dispatch(updateSelectedDropDown(''));
        dispatch(updateDataTable([]));
        dispatch(updateVisualTable([]));
        dispatch(updateElementId(''));
        //
        dispatch(updateIsLoading(true));
        const changingFunctionId: string = entitySheetsConstants.ENTITY_FUNCTION_ID.split('-').join('mynr');
        // Getting => indexTable
        let basicInformationTableNameId: string = '';
        let navigationTableNameId: string = '';
        let columnsInvisibleTableNameId: string = '';
        const newIndexTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, `apdm_${changingFunctionId}_index`);
        // Checking or data exist
        if (newIndexTable.length !== 0 && Object.keys(newIndexTable[0]).length === 0) {
            dispatch(updateIsLoading(false));
            return;
        }
        //
        newIndexTable.forEach((item: any) => {
            switch (item.table_label_name) {
                case 'basic_information':
                    basicInformationTableNameId = item.table_name;
                    break;
                case 'navigation':
                    navigationTableNameId = item.table_name;
                    break;
                case 'columns_invisible':
                    columnsInvisibleTableNameId = item.table_name;
                    break;
            }
        });
        dispatch(updateIndexTable(newIndexTable));
        // Getting => basicInformationTable
        const newBasicInformationTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, basicInformationTableNameId);
        // table sorting
        const sortingBasicInformationTable: any[] = newBasicInformationTable.sort((a, b) => a.order - b.order);
        dispatch(updateBasicInformationTable(sortingBasicInformationTable));
        // Getting element
        let newElementId: string = '';
        newBasicInformationTable.forEach((item: any) => {
            if (item.column_name === 'product_id') {
                newElementId = item.value;
            }
        });
        dispatch(updateElementId(newElementId));
        // Getting => navigationTable
        const newNavigationTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, navigationTableNameId);
        // Getting Categories (category_name, table_name, drop_down_name)
        const newCategoriesDataMap: TEntitySheetsCategoryData = new Map();
        newNavigationTable.forEach((item: any) => {
            if (newCategoriesDataMap.has(item.navigation_label)) {
                if (newCategoriesDataMap.get(item.navigation_label)?.has(item.tab_name)) {
                    newCategoriesDataMap.get(item.navigation_label)?.get(item.tab_name)?.dropDownElementsData.set(item.drop_down, item.table_name);
                    if (item.visual_table !== null) {
                        newCategoriesDataMap.get(item.navigation_label)!.get(item.tab_name)!.visualTableName = item.visual_table;
                    }
                }
                else {
                    const dropDownElementData: {dropDownName: string; tableNameId: string} = item.drop_down !== null ? {dropDownName: item.drop_down, tableNameId: item.table_name} : {dropDownName: '', tableNameId: item.table_name};
                    const visualTableName: string = item.visual_table !== null ? item.visual_table : '';
                    newCategoriesDataMap.get(item.navigation_label)?.set(item.tab_name, {dropDownElementsData: new Map(), visualTableName: visualTableName});
                    newCategoriesDataMap.get(item.navigation_label)?.get(item.tab_name)?.dropDownElementsData.set(dropDownElementData.dropDownName, dropDownElementData.tableNameId);
                }
            }
            else {
                newCategoriesDataMap.set(item.navigation_label, new Map());
                const dropDownElementData: {dropDownName: string; tableNameId: string} = item.drop_down !== null ? {dropDownName: item.drop_down, tableNameId: item.table_name} : {dropDownName: '', tableNameId: item.table_name};
                const visualTableName: string = item.visual_table !== null ? item.visual_table : '';
                newCategoriesDataMap.get(item.navigation_label)?.set(item.tab_name, {dropDownElementsData: new Map(), visualTableName: visualTableName});
                newCategoriesDataMap.get(item.navigation_label)?.get(item.tab_name)?.dropDownElementsData.set(dropDownElementData.dropDownName, dropDownElementData.tableNameId);
            }
        });
        dispatch(updateCategoriesData(newCategoriesDataMap));
        // Second step
        if (newCategoriesDataMap.size !== 0) {
            const newSelectedCategory: string = newCategoriesDataMap.keys().next().value!;
            dispatch(updateSelectedCategory(newSelectedCategory));
            if (newCategoriesDataMap.get(newSelectedCategory)!.size !== 0) {
                const newSelectedTable: string = newCategoriesDataMap.get(newSelectedCategory)!.keys().next().value!;
                dispatch(updateSelectedTable(newSelectedTable));
                if (newCategoriesDataMap.get(newSelectedCategory)!.get(newSelectedTable)?.dropDownElementsData.size !== 0) {
                    const newSelectedDropDown: string | undefined = newCategoriesDataMap.get(newSelectedCategory)!.get(newSelectedTable)?.dropDownElementsData.keys().next().value;
                    dispatch(updateSelectedDropDown(newSelectedDropDown!));
                    // Getting visualTable
                    const visualTableNameId: string = newCategoriesDataMap.get(newSelectedCategory)!.get(newSelectedTable)!.visualTableName;
                    if (visualTableNameId !== '') {
                        const newVisualDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, visualTableNameId);
                        dispatch(updateVisualTable(newVisualDataTable));
                    }
                    // Getting dataTable
                    const dataTableNameId: string = newCategoriesDataMap.get(newSelectedCategory)!.get(newSelectedTable)!.dropDownElementsData.get(newSelectedDropDown!)!;
                    const newDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, dataTableNameId);
                    // newDataTable sorting
                    const sortingNewDataTable: any[] = newDataTable.sort((a, b) => a.position - b.position);
                    dispatch(updateDataTable(sortingNewDataTable));
                    // Getting invisibleColumnsTable
                    const newinvisibleColumnsTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, columnsInvisibleTableNameId);
                    dispatch(updateInvisibleColumnsTable(newinvisibleColumnsTable));
                    // Getting invisibleColumns
                    const newInvisibleColumns: Set<string> = new Set();
                    newinvisibleColumnsTable.forEach((item: any) => {
                        if (item.table_name === dataTableNameId) {
                            newInvisibleColumns.add(item.table_column);
                        }
                    });
                    dispatch(updateInvisibleColumns(newInvisibleColumns));
                }
            }
        }
        dispatch(updateIsLoading(false));
    };
};

function updateDataAfterDropDownChanging (selected_drop_down: string): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        if (state.entitySheets.isLoading || selected_drop_down === state.entitySheets.selectedDropDown) return;
        //
        dispatch(updateIsLoading(true));
        dispatch(updateVisualTable([]));
        dispatch(updateDataTable([]));
        dispatch(updateSelectedDropDown(''));
        dispatch(updateInvisibleColumns(new Set()));
        //
        const selectedCategory: string = state.entitySheets.selectedCategory;
        const selectedTable: string = state.entitySheets.selectedTable;
        dispatch(updateSelectedDropDown(selected_drop_down));
        const visualTableNameId: string = state.entitySheets.categoriesData.get(selectedCategory).get(selectedTable).visualTableName;
        if (visualTableNameId !== '') {
            const newVisualTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, visualTableNameId);
            dispatch(updateVisualTable(newVisualTable));
        }
        // Getting ==> dataTable
        const newSelectedTableNameId: string = state.entitySheets.categoriesData.get(selectedCategory).get(selectedTable).dropDownElementsData.get(selected_drop_down);
        const newDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, newSelectedTableNameId);
        // newDataTable sorting
        const sortingNewDataTable: any[] = newDataTable.sort((a, b) => a.position - b.position);            
        dispatch(updateDataTable(sortingNewDataTable));
        // Getting ==> invisibleColumns
        const newInvisibleColumns: Set<string> = new Set();
        state.entitySheets.invisibleColumnsTable.forEach((item: any) => {
            if (item.table_name === newSelectedTableNameId) {
                newInvisibleColumns.add(item.table_column);
            }
        });
        dispatch(updateInvisibleColumns(newInvisibleColumns));
        dispatch(updateIsLoading(false));
    };
};

function updateDataAfterTableChanging (selected_table: string): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        if (state.entitySheets.isLoading || selected_table === state.entitySheets.selectedTable) return;
        //
        dispatch(updateIsLoading(true));
        dispatch(updateVisualTable([]));
        dispatch(updateDataTable([]));
        dispatch(updateSelectedDropDown(''));
        dispatch(updateSelectedTable(selected_table));
        dispatch(updateInvisibleColumns(new Set()));
        //
        const selectedCategory: string = state.entitySheets.selectedCategory;
        const newSelectedDropDown: string = state.entitySheets.categoriesData.get(selectedCategory).get(selected_table).dropDownElementsData.keys().next().value;
        dispatch(updateSelectedDropDown(newSelectedDropDown));
        const visualTableNameId: string = state.entitySheets.categoriesData.get(selectedCategory).get(selected_table).visualTableName;
        if (visualTableNameId !== '') {
            const newVisualTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, visualTableNameId);
            dispatch(updateVisualTable(newVisualTable));
        }
        const newSelectedTableNameId: string = state.entitySheets.categoriesData.get(selectedCategory).get(selected_table).dropDownElementsData.get(newSelectedDropDown);
        const newDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, newSelectedTableNameId);
        // newDataTable sorting
        const sortingNewDataTable: any[] = newDataTable.sort((a, b) => a.position - b.position);   
        dispatch(updateDataTable(sortingNewDataTable));
        // Getting ==> invisibleColumns
        const newInvisibleColumns: Set<string> = new Set();
        state.entitySheets.invisibleColumnsTable.forEach((item: any) => {
            if (item.table_name === newSelectedTableNameId) {
                newInvisibleColumns.add(item.table_column);
            }
        });
        dispatch(updateInvisibleColumns(newInvisibleColumns));
        dispatch(updateIsLoading(false));
    };
};

function updateDataAfterCategoryChanging (selected_category: string): ThunkAction<Promise<void>, RootState, unknown, AnyAction> {
    return async (dispatch, getState) => {
        const state: RootState = getState();
        if (state.entitySheets.isLoading || selected_category === state.entitySheets.selectedCategory) return;
        dispatch(updateIsLoading(true));
        //
        dispatch(updateVisualTable([]));
        dispatch(updateDataTable([]));
        //
        dispatch(updateSelectedCategory(selected_category));
        const categoryTableNames: string[] = Array.from(state.entitySheets.categoriesData.get(selected_category).keys());
        if (categoryTableNames.length !== 0) {
            dispatch(updateSelectedTable(categoryTableNames[0]));
            const dropDownNames: string[] = Array.from(state.entitySheets.categoriesData.get(selected_category).get(categoryTableNames[0]).dropDownElementsData.keys());
            if (dropDownNames.length !== 0) {
                dispatch(updateSelectedDropDown(dropDownNames[0]));
                // Getting ==> visualTable
                if (state.entitySheets.categoriesData.get(selected_category).get(categoryTableNames[0]).visualTableName !== '') {
                    const visualTableNameId: string = state.entitySheets.categoriesData.get(selected_category).get(categoryTableNames[0]).visualTableName;
                    const newVisualTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, visualTableNameId);
                    dispatch(updateVisualTable(newVisualTable));
                }
                // Getting ==> dataTable
                const tableNameId: string = state.entitySheets.categoriesData.get(selected_category).get(categoryTableNames[0]).dropDownElementsData.get(dropDownNames[0]);
                const newDataTable: any[] = await dataService.getTableDataForWorkspace(state.appData.selectedWorkspace.id, tableNameId);
                // newDataTable sorting
                const sortingNewDataTable: any[] = newDataTable.sort((a, b) => a.position - b.position);   
                // Getting ==> invisibleColumns
                const newInvisibleColumns: Set<string> = new Set();
                state.entitySheets.invisibleColumnsTable.forEach((item: any) => {
                    if (item.table_name === tableNameId) {
                        newInvisibleColumns.add(item.table_column);
                    }
                });
                dispatch(updateInvisibleColumns(newInvisibleColumns));
                dispatch(updateIsLoading(false));
                dispatch(updateDataTable(sortingNewDataTable));
            }
            else {
                // ADD CASE
            }
        }
        else {
            // ADD CASE
        }
        dispatch(updateIsLoading(false));
    };
};