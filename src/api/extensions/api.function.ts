import axios from 'axios';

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
    api.callFunction = async (functionCallDTO: any) => {
        const response = await axios.post('function/call', functionCallDTO);
        return response;
    };

    api.callProductRelationNetwork = async (functionCallDTO: any) => {
        console.log("=== API Layer: POST Request ===");
        console.log("Endpoint: ProductRelationNetwork/product_relation_network_call");
        console.log("Request Body:", functionCallDTO);
        console.log("Request Body (stringified):", JSON.stringify(functionCallDTO, null, 2));
        
        const response = await axios.post('ProductRelationNetwork/product_relation_network_call', functionCallDTO);
        
        console.log("=== API Layer: Response ===");
        console.log("Response:", response);
        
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