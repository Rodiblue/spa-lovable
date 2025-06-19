import axios from 'axios';
import { IDecisionPoolObject } from './../../redux/reducers/decisionPool.reducer';

const extendApi = (api: any) => {
    api.getDecisionPoolData = async () => {
        const response = await axios.get('decisionPool/list');
        return response;
    };

    api.createDecisionPoolObject = async (object: IDecisionPoolObject) => {
        const response = await axios.post('decisionPool/create', object);
        return response;
    };

    api.deleteDecisionPoolObject = async (object_uuid: number) => {
        const response = await axios.delete(`decisionPool/delete/${object_uuid}`);
        return response;
    };

    return api;
}

export { extendApi as extendDecisionPoolApi };