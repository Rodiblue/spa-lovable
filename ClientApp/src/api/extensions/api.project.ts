import axios from 'axios';

const extendApi = (api: any) => {
    api.getProjectList = async (userId: string) => {
        const response = await axios.get(`project/list/${userId}`);
        return response;
    };

    api.getProject = async (projectId: string) => {
        const response = await axios.get(`project/${projectId}`);
        return response;
    };

    api.createProject = async (userId: string, name: string, description: string) => {
        const project = { userId, name, description };

        const response = await axios.post('project/create', project);
        return response;
    };

    api.updateProject = async (project: any) => {
        const response = await axios.post('project/update', project);
        return response;
    };

    api.deleteProject = async (projectId: string) => {
        const response = await axios.delete(`project/delete/${projectId}`);
        return response;
    };

    return api;
};

export { extendApi as extendProjectApi };
