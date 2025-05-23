import axios from 'axios';

const extendApi = (api: any) => {
    // CSTask
    // GET
    api.getTaskInfo = async (correlationId: string) => {
        const response = await axios.get(`cstask/${correlationId}`);
        return response;
    };

    // POST
    api.getCsTaskList = async (data: any) => {
        const response = await axios.post('cstask/list/', data);
        return response;
    };

    api.callEncode = async (data: any) => {
        const response = await axios.post('cstask/base64/encode', data, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8'
            }
        });
        return response;
    };

    api.callDecode = async (data: any) => {
        const response = await axios.post('cstask/base64/decode', data, {
            responseType: 'text',
            headers: {
                'Content-Type': 'text/plain; charset=utf-8'
            }
        });
        return response;
    };

    return api;
};
export { extendApi as extendCsTaskApi };