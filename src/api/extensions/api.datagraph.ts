import axios from 'axios';
import { IDataGraphInstance } from '../../models';

const extendApi = (api: any) => {

    // get existing data-graph-instances
    api.getDataGraphInstanceList = async (workspaceId: string) => {
        let getGraphInstanceRequestDTO = {
            workspaceId: workspaceId,
            dataGraphStatusName: "2"
        };
        const response = await axios.post('/datagraph/instance/list', getGraphInstanceRequestDTO);
        return response;
    };

    // get existing data-graph-instance
    api.getDataGraphInstance = async (dataGraphInstanceId: string) => {
        let getGraphInstanceRequestDTO = {
            DataGraphInstanceId: dataGraphInstanceId,
            dataGraphStatusName: "2"
        };
        const response = await axios.post('/datagraph/instance', getGraphInstanceRequestDTO);
        return response;
    };

    api.createDataGraphInstance = async (dataGraphInstance: IDataGraphInstance) => {
        const response = await axios.post('datagraph/instance/create', dataGraphInstance);
        return response;
    };

    api.removeDataGraphInstance = async (dataGraphInstanceId: string) => {
        const response = await axios.delete(`/datagraph/instance/${dataGraphInstanceId}/delete`);
        return response;
    };

    api.updateDataGraphInstance = async (dataGraphInstance: IDataGraphInstance) => {
        const response = await axios.put(`/datagraph/instance/${dataGraphInstance.id}/update`, dataGraphInstance);
        return response;
    };

    api.updateProject = async (project: any) => {
        const response = await axios.post('project/update', project);
        return response;
    };

    return api;

};
export { extendApi as extendDataGraphApi };
