/* eslint-disable @typescript-eslint/indent */

// # Example message structure from SignalR Socket
//
// {
//     type: "EVENT_FUNCTION_FINISHED"
//     userId: "adc8dc06-cf15-4bf6-88c5-7b09d91274d8",
//     workspaceId: "8e615a70-d40b-4980-9a1f-a8c20b0de15e",
//     functionId: "aeb99c9b-1f0d-470d-ab38-a840624781ed",
//     message: "Function successfully finished",
//     i18n_key: "function_success",
//     timestamp: "2022-03-11 23:12:11",
// }

type SocketMessageType = 'EVENT_DB_CREATED' |
    'EVENT_FUNCTION_FINISHED' |
    'EVENT_IMPORT_FINISHED' |
    'EVENT_CREATE_DB_ERROR' |
    'EVENT_FUNCTION_ERROR' |
    'EVENT_IMPORT_ERROR' |
    'EVENT_DATASOURCE_UPDATE' |
    'EVENT_DATASOURCE_UPDATE_ERROR';

interface ISocketMessage {
    type: SocketMessageType;
    userId: string;
    workspaceId: string;
    functionId: string;
    message: string;
    i18nKey: string;
    timestamp: string;
}


export type { SocketMessageType, ISocketMessage };