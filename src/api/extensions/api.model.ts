import axios from 'axios';

const extendApi = (api: any) => {

    api.getModels = async (workspaceId: string) => {
        const response = await axios.get(`model/list/${workspaceId}`);
        return response;
    };

    api.getModel = async (modelId: string) => {
        const response = await axios.get(`model/${modelId}`);
        return response;
    };

    api.createModel = async (model: any) => {
        const response = await axios.post('model/create', model);
        return response;
    };

    api.updateModel = async (model: any) => {
        const response = await axios.post('model/update', model);
        return response;
    };

    api.deleteModel = async (workspaceId: string, modelId: string) => {
        const response = await axios.delete(`model/delete/${workspaceId}?modelId=${modelId}`);
        return response;
    };

    return api;

};


export { extendApi as extendModelApi };