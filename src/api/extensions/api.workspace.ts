import axios from 'axios';

const extendApi = (api: any) => {

    api.getWorkspaces = async (projectId: string) => {
        const response = await axios.get(`workspace/list/${projectId}`);
        return response;
    };

    api.getWorkspace = async (workspaceId: string) => {
        const response = await axios.get(`workspace/${workspaceId}`);
        return response;
    };

    api.createDataPipeline = async (projectId: string, name: string, description: string, isSolution: boolean, isPublic: boolean) => {
        const dataPipeline = { projectId, name, description, isSolution, isPublic };
        const response = await axios.post('workspace/create_datapipeline', dataPipeline);
        return response;
    };

    api.createWorkspace = async (projectId: string, name: string, description: string) => {
        const workspace = { projectId, name, description };
        const response = await axios.post('workspace/create', workspace);
        return response;
    };

    api.cloneWorkspaceTemplate = async (workspaceId: string, newWorkspaceName: string) => {
        const response = await axios.put(`model/${workspaceId}/clonetemplate?newWorkspaceName=${newWorkspaceName}`);
        return response;
    };

    api.updateWorkspace = async (workspace: any) => { // @todo define dto object
        // const workspace = { workspaceId, projectId, name, description, isSolution };
        const response = await axios.post('workspace/update', workspace);
        return response;
    };

    api.deleteWorkspace = async (workspaceId: string) => {
        const response = await axios.delete(`workspace/delete/${workspaceId}`);
        return response;
    };

    return api;

};


export { extendApi as extendWorkspaceApi };