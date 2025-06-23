import CustomStore from 'devextreme/data/custom_store';
import DataSource from 'devextreme/data/data_source';
import { LoadOptions } from 'devextreme/data/load_options';
import { API, ApiResult, handleResponse } from '../api/';
import { IMapping, IWorkspace } from '../models';

export const dataService = {
    getWorkspaceMapping,
    updateWorkspaceMapping,
    importMappingData,
    handleResponse,
    getConnectorTypeCategories,
    getConnectorTypes,
    getAllConnectorData,
    getDatasourceAsEntity,
    getTableData,
    getTableDataForWorkspace,

    getTableDataWithOptions,
    insertUserdatabaseData,
    insertUserdatabaseDataRows,
    deleteUserdatabaseData,
    deleteUserdatabaseDataRows,
    updateUserdatabaseData,
    updateUserdatabaseDataRows,
    getUserdatabaseServerInfo,
    getUserdatabaseDevExpressDatasource
};

/**
 * Get mapping for workspace
 *
 * @param {string} workspaceId GUID of workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getWorkspaceMapping(workspaceId: string): Promise<ApiResult> {
    const response = await API.getWorkspaceMapping(workspaceId);
    const result = handleResponse(response);
    return result;
}

/**
 * Send mapping for workspace
 * @param {string} workspaceId GUID of workspace
 * @param {IMapping} mapping Mapping obj
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateWorkspaceMapping(workspaceId: string, mapping: IMapping): Promise<ApiResult> {
    const response = await API.updateWorkspaceMapping(workspaceId, mapping);
    const result = handleResponse(response);
    return result;
}

/**
 * Import mapped Data
 * @param {string} workspaceId GUID of workspace
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function importMappingData(workspaceId: string): Promise<ApiResult> {
    const response = await API.importMappedDataToWorkspace(workspaceId);
    const result = handleResponse(response);
    return result;
}

/**
 * Get connectorTypeCategories
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getConnectorTypeCategories(): Promise<ApiResult> {
    const response = await API.getConnectorTypeCategories();
    const result = handleResponse(response);
    return result;
};

/**
 * Get connectorTypes
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getConnectorTypes(): Promise<ApiResult> {
    const response = await API.getConnectorTypes();
    const result = handleResponse(response);
    return result;
};

/**
 * get all DataSourcses starting with ConnectorTypeCategory;ConnectorType;ConnectorData;DataSources
 * @param {string} projectId GUID of project
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getAllConnectorData(projectId: string): Promise<ApiResult> {
    const response = await API.getAllConnectorData(projectId);
    const result = handleResponse(response);
    return result;
};

/**
 * get a DataSourcse as modeller entity JSON
 * @param {string} datasourceId GUID of datasource
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getDatasourceAsEntity(datasourceId: string): Promise<ApiResult> {
    const response = await API.getDatasourceAsEntity(datasourceId);
    const result = handleResponse(response);
    return result;
};

/**
 * get entity- or relation-Data from selected model-item in modeller with standard limiter of 200 positions
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getTableData(workspaceId: string, tableName: string): Promise<ApiResult> {
    const response = await API.getUserdatabaseData(workspaceId, tableName, 100000, 0);
    const result = handleResponse(response);
    return result;
};


/**
 * get entity- or relation-Data from selected model-item in modeller with standard limiter of 10000 positions
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getTableDataForWorkspace(workspaceId: string, tableName: string): Promise<any[]> {
    let index: number = 100000;
    let offset: number = 0;
    let offsetMax = 100000000;
    let result: any = null;
    let data: any[] = [];
    let dataIterate: any[] = [];
    const response = await API.getUserdatabaseData(workspaceId, tableName, index, offset);
    data = handleResponse(response).data;
    dataIterate = handleResponse(response).data;
    // const res = handleResponse(response);

    while (dataIterate.length !== 0 && offset < offsetMax && Object.keys(dataIterate[0]).length !== 0 ) {
        offset = offset + 100000;
        const res = await API.getUserdatabaseData(workspaceId, tableName, index, offset);
        dataIterate = handleResponse(res).data;
        dataIterate.forEach(d => {
            data.push(d);
        });
    }

    // console.log('count', data.length);
    result = data;
    return result;
};





/**
 * get entity- or relation-Data from selected model-item in modeller with standard limiter
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @param {LoadOptions} loadOptions Devexpress DataGrid options
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getTableDataWithOptions(workspaceId: string, tableName: string, loadOptions: LoadOptions): Promise<ApiResult> {
    const response = await API.getUserdatabaseDataWithOptions(workspaceId, tableName, loadOptions);
    const result = handleResponse(response);
    return result;
};

/**
 * Insert row in user db
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @param {any} values the row values
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function insertUserdatabaseData(workspaceId: string, tableName: string, values: any) {
    const response = await API.insertUserdatabaseData(workspaceId, tableName, values);
    const result = handleResponse(response);
    return result;
};

/**
 * Insert rows in user db
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @param {any} values the row values
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function insertUserdatabaseDataRows(workspaceId: string, tableName: string, values: any) {
    const response = await API.insertUserdatabaseDataRows(workspaceId, tableName, values);
    const result = handleResponse(response);
    return result;
};

/**
 * Delete row in user db
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @param {string} key the row-key for identification
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function deleteUserdatabaseData(workspaceId: string, tableName: string, key: string) {
    const response = await API.deleteUserdatabaseData(workspaceId, tableName, key);
    const result = handleResponse(response);
    return result;
};

/**
 * Delete row in user db
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @param {string} key the row-key for identification
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function deleteUserdatabaseDataRows(workspaceId: string, tableName: string, values: any) {
    const response = await API.deleteUserdatabaseDataRows(workspaceId, tableName, values);
    const result = handleResponse(response);
    return result;
};


/**
 * Update row in user db
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @param {string} key the row-key for identification
 * @param {any} values the row-values
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateUserdatabaseData(workspaceId: string, tableName: string, key: string, values: any) {
    console.log(values);
    const response = await API.updateUserdatabaseData(workspaceId, tableName, key, values);
    console.log(response);
    const result = handleResponse(response);
    return result;
};

/**
 * Update row in user db
 * @param {string} workspaceId GUID of workspace
 * @param {string} tableName String of selected model-item (entity,relation, function etc.)
 * @param {any} values the row-values
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function updateUserdatabaseDataRows(workspaceId: string, tableName: string, values: any) {
    console.log(values);
    const response = await API.updateUserdatabaseDataRows(workspaceId, tableName, values);
    console.log(response);
    const result = handleResponse(response);
    return result;
};

/**
 * Get userdatabase server info
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function getUserdatabaseServerInfo(): Promise<ApiResult> {
    const response = await API.getUserdatabaseServerInfo();
    const result = handleResponse(response);
    return result;
};

let lastSkip = 0;
let lastTake = 10;

/**
 * Build a datagrid-datasource for workspace and a selected table
 * @param {IWorkspace} workspace The workspace item
 * @param {string} table Name of selected Table
 * @returns {DataSource} Devexpress Data-Source
 */
function getUserdatabaseDevExpressDatasource(workspace: IWorkspace, table: string): DataSource{
    return new DataSource({
        store: new CustomStore({
            key: "_uuid",
            load: async (loadOptions: LoadOptions) => {
                let entries: any [] = [];
                if (workspace.hasDataServiceDB()){
                    if(table){

                        if ((loadOptions.take === undefined) && (loadOptions.skip === undefined) && (loadOptions.requireTotalCount === true)) {
                            loadOptions.take = lastTake;
                            loadOptions.skip = lastSkip;
                        }
                        else {
                            lastTake = loadOptions.take !== undefined ? loadOptions.take : lastTake;
                            lastSkip = loadOptions.skip !== undefined ? loadOptions.skip: lastSkip;
                        }
                        loadOptions.requireTotalCount = true;
                        const result = await dataService.getTableDataWithOptions(workspace.id, table, loadOptions);
                        entries = result.data;
                    }
                }
                return entries;
            },
            // totalCount: (opts) => {
            //     return new Promise((resolve, reject) => {
            //         resolve(1);
            //     });
            // },
            insert: async (values: any) => {
                await dataService.insertUserdatabaseData(workspace.id, table, values);
            },
            remove: async (key: string) => {
                await dataService.deleteUserdatabaseData(workspace.id, table, key);
            },
            update: async (key: string, values: any) => {
                await dataService.updateUserdatabaseData(workspace.id, table, key, values);
            }
        })
    });
};




