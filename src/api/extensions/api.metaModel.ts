import axios from 'axios';

const extendApi = (api: any) => {
    api.getPublicMetaModels = async () => {
        const response = await axios.get('/metamodel');
        return response;
    };

    api.getPrivateMetaModels = async () => {
        const response = await axios.get('/metamodel/private');
        return response;
    };

    api.getPrivateMetaModel = async (modelId: string) => {
        const response = await axios.get(`/metamodel/${modelId}`);
        return response;
    };

    api.createPrivateMetaModel = async (model: any) => {
        // @todo define dto object
        const response = await axios.post('/metamodel/private/create', model);
        return response;
    };

    api.updatePrivateMetaModel = async (model: any) => {
        // @todo define dto object
        const response = await axios.post('/metamodel/private/update', model);
        return response;
    };

    api.deletePrivateMetaModel = async (modelId: string) => {
        // @todo define dto object
        const response = await axios.delete(
            `/metamodel/delete/private/${modelId}`
        );
        return response;
    };

    return api;
};

export { extendApi as extendMetaModelApi };
