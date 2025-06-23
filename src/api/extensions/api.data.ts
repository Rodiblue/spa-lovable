import axios from 'axios';
import { LoadOptions } from 'devextreme/data/load_options';
import IMapping from '../../models/mapping';
import { isNotEmpty } from '../../utils/object';

const extendApi = (api: any) => {


    // Mapping
    // get existing mapping
    api.getWorkspaceMapping = async (workspaceId: string) => {
        const response = await axios.get(`/mapping/workspace/${workspaceId}`);

        return response;
    };

    // import data with saved mapping
    api.importMappedDataToWorkspace = async (workspaceId: string) => {
        const response = await axios.put(`/mapping/workspace/${workspaceId}/import`);
        return response;

    };

    api.updateWorkspaceMapping = async (workspaceId: string, mapping: IMapping) => {
        const response = await axios.put(`/mapping/workspace/${workspaceId}`, mapping);
        return response;
    };

    // DataConnector
    // Get connectorTypeCategories
    api.getConnectorTypeCategories = async () => {
        const response = await axios.get('/connector/connector_type_category/list');
        return response;
    };

    // Get connectorTypes
    api.getConnectorTypes = async () => {
        const response = await axios.get('/connector/connector_type/list');
        return response;
    };

    // get all DataSourcses starting with ConnectorTypeCategory;ConnectorType;ConnectorData;DataSources
    api.getAllConnectorData = async (projectId: string) => {
        const response = await axios.get(`/connector/all_data/${projectId}`);
        return response;
    };

    // get datasource structure in modeller entity format
    api.getDatasourceAsEntity = async (datasourceId: string) => {
        const response = await axios.get(`/data_source/entities?DataSources=${datasourceId}`);
        return response;
    };

    // User-DB
    // get db structure
    api.getUserdatabaseStructure = async (workspaceId: string) => {
        const response = await axios.get(`/userdatabase/structure/tables/${workspaceId}`);
        return response;
    };

    api.getUserdatabaseData = async (workspaceId: string, tableName: string, limit: number, offset: number) => {
        const response = await axios.get(`/userdatabase/data/${workspaceId}/${tableName}?limit=${limit}&offset=${offset}`);
        return response;
    };

    // get db-data for datagrid with loadOptions
    api.getUserdatabaseDataWithOptions = async (workspaceId: string, tableName: string, loadOptions: LoadOptions) => {
        let params = '?';
        [
            "filter",
            "group",
            "groupSummary",
            "parentIds",
            "requireGroupCount",
            "requireTotalCount",
            "searchExpr",
            "searchOperation",
            "searchValue",
            "select",
            "sort",
            "skip",
            "take",
            "totalSummary",
            "userData"
        ].forEach((i) => {
            let key = i as keyof LoadOptions;
            if(key in loadOptions && isNotEmpty(loadOptions[key])) { params += `${i}=${JSON.stringify(loadOptions[key])}&`;}
        });
        params = params.slice(0, -1);
        const response = await axios.get(`/userdatabase/data/${workspaceId}/${tableName}/opts${params}`);
        return response;
    };

    // insert a new row in user-db 
    api.insertUserdatabaseData = async (workspaceId: string, tableName: string, values: any, schema: string = 'public') => {
        const response = await axios.post(`/userdatabase/data/${workspaceId}/${schema}/${tableName}/row/add`, values);
        return response;
    };

    // insert new rows in user-db
    api.insertUserdatabaseDataRows = async (workspaceId: string, tableName: string, values: any, schema: string = 'public') => {
        const response = await axios.post(`/userdatabase/data/${workspaceId}/${schema}/${tableName}/rows/add`, values);
        return response;
    };

    // remove a row in user-db
    api.deleteUserdatabaseData = async (workspaceId: string, tableName: string, key: any, schema: string = 'public') => {
        const response = await axios.delete(`/userdatabase/data/${workspaceId}/${schema}/${tableName}/row/${key}`);
        return response;
    };

    // remove rows in user-db
    api.deleteUserdatabaseDataRows = async (workspaceId: string, tableName: string, values: any, schema: string = 'public') => {
        const response = await axios.post(`/userdatabase/data/${workspaceId}/${schema}/${tableName}/rows/delete`, values);
        return response;
    };

    // update data row in user-db
    api.updateUserdatabaseData = async (workspaceId: string, tableName: string, key: any, editedRowValues: any, schema: string = 'public') => {
        const response = await axios.put(`/userdatabase/data/${workspaceId}/${schema}/${tableName}/row/${key}/update`, editedRowValues);
        return response;
    };

    // // update data rows in user-db
    // api.updateUserdatabaseDataRows = async (workspaceId: string, tableName: string, editedRowValues: any, schema: string = 'public') => {
    // const response = await axios.put(`/userdatabase/data/${workspaceId}/${schema}/${tableName}/rows/update`, editedRowValues);
    // return response;
    // };

    // update data rows in user-db
    api.updateUserdatabaseDataRows = async (workspaceId: string, tableName: string, editedRowValues: any, schema: string = 'public') => {
        const response = await axios.put(`/userdatabase/data/${workspaceId}/${schema}/${tableName}/rows/update`, editedRowValues);
        return response;
    };

    // User-DB Server
    api.getUserdatabaseServerInfo = async () => {
        const response = await axios.get(`/data/server/userinfo`);
        return response;
    };


    return api;

};
export { extendApi as extendDataApi };
