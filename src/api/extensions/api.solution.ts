import axios from 'axios';

const extendApi = (api: any) => {

    api.getSolutions = async () => {
        const response = await axios.get('workspace/solution/list');
        return response;
    };

    api.createWorkspaceFromSolution = async (solutionId: string, projectId: string, name: string, description: string) => {
        const workspace = { name, description, projectId };
        const response = await axios.post(`workspace/solution/${solutionId}/create_workspace`, workspace);
        return response;
    };

    return api;

};


export { extendApi as extendSolutionApi };