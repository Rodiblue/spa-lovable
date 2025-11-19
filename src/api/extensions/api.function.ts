import axios from 'axios';
import { ICsFunctionCall } from '../../models';
import ICommonFunctionCall from '../../models/templateFunctionCall';

const extendApi = (api: any) => {
    // CSFunction
    // GET
    api.getWorkspaceFunctionList = async (workspaceId: string) => {
        const response = await axios.get(`function/list/${workspaceId}`);
        return response;
    };

    api.getFunctionScript = async (functionId: string, isBase64: boolean) => {
        const response = await axios.get(`function/${functionId}/script/base64/${isBase64}`);
        return response;
    };

    api.getFunctionCaterories = async () => {
        const response = await axios.get('function/function_category/list');
        return response;
    };

    api.getFunctionParameterTypes = async () => {
        const response = await axios.get('function/function_parameter_type/list');
        return response;
    };

    api.getFunctionWorkflowStatus = async (workspaceId: string) => {
        const response = await axios.get(`function/function_workflow/workspace/${workspaceId}/status`);
        return response;
    };

    // POST
    api.callFunction = async (functionCallDTO: ICsFunctionCall) => {
        const response = await axios.post('function/call', functionCallDTO);
        return response;
    };

    api.callProductOverviewFunction = async (functionCallDTO: ICommonFunctionCall) => {
        const response = await axios.post('function/product_overview_call', functionCallDTO);
        return response;
    };

    api.callEntitySheetsFunction = async (functionCallDTO: ICommonFunctionCall) => {
        console.log(functionCallDTO);
        const response = await axios.post('function/entity_sheets_call', functionCallDTO);
        console.log(response);
        return response;
    };

    api.callProductRelationNetworkFunction = async (functionCallDTO: ICommonFunctionCall) => {
        const response = await axios.post('function/product_relation_network_call', functionCallDTO);
        return response;
    };

    api.startFunctionWorkflow = async (workspaceId: string) => {
        const response = await axios.post(`function/function_workflow/workspace/${workspaceId}/create?start=true`);
        return response;
    };

    // create user function
    api.createFunction = async (functionDTO: any) => {
        const response = await axios.post('function/create', functionDTO);
        return response;
    };

    // PUT
    api.updateFunction = async (functionId: string, functionScript: string) => {
        // console.log('try to update', functionId, functionScript);
        let script: string = functionScript;
        const response = await axios.put(`function/${functionId}/script/update`, script, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8"
            }
        });
        return response;
    };

    api.updateFunctionDict = async (functionId: string, dict: any) => {
        const response = await axios.put(`function/${functionId}/update`, dict);
        return response;
    };



    // DELETE
    api.deleteUserFunction = async (functionId: string) => {
        const response = await axios.delete(`function/${functionId}/delete`);
        return response;
    };

    return api;

};
export { extendApi as extendFunctionApi };