// import axios from 'axios';
// import { Configuration, OpenAIApi } from 'openai';

// const API_KEY: string = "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";
// const ASSISTENT_ID: string = "asst_8i4kSO19bgkIBmcoZOiJzOc7";
// const config = new Configuration({ apiKey: API_KEY,});
// Delete it
// delete config.baseOptions.headers['User-Agent'];

// const openaiapi = new OpenAIApi(
//     config
// );

const extendApi = (api: any) => {

    api.sendAiAssistentMessage = async (message: string) => {
        console.log(message)
        const response = null;
        // const response = await openaiapi.createCompletion({
        //     model: 'gpt-4o-mini',
        //     // model: 'gpt-3.5-turbo-1106',
        //     // messages: [{role: 'user', content: message}],
        //     prompt: message,
        //     max_tokens: 600
        // });
        // console.log(response);

        return response;
    };

    // api.createDecisionPoolObject = async (object: IDecisionPoolObject) => {
    //     const response = await axios.post('decisionPool/create', object);
    //     return response;
    // };

    // api.deleteDecisionPoolObject = async (object_uuid: number) => {
    //     const response = await axios.delete(`decisionPool/delete/${object_uuid}`);
    //     return response;
    // };

    return api;
}

export { extendApi as extendAiAssistentApi };