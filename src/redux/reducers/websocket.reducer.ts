import { websocketConstants } from '../actions/constants.action';


const initialState = {
    connected: false,
    messages: [],

    update: {value: false}
};

interface IWsAction {
    type: string;
    timestamp: string;
    message: string;

    update: {value: boolean}
}

export function websocketReducer(state = initialState, action: IWsAction) {
    switch (action.type) {
        case websocketConstants.UPDATE_SOKET:
            return {...state, update: {value: false}}
        case websocketConstants.SOCKET_CONNECTED:
            return { ...state, connected: true };
        case websocketConstants.SOCKET_DISCONNECTED:
            return { ...state, connected: false };
        case websocketConstants.SOCKET_MESSAGE_RECEIVED:
            let newMessages: string[] = [...state.messages];
            newMessages.push(`${action.timestamp} - ${action.message}`);
            return { ...state, messages: newMessages };
        case websocketConstants.SOCKET_MESSAGE_CLEAR:
            return { ...state, messages: [] };
        case websocketConstants.SOCKET_MESSAGE_CLEAR:
        default:
            return state;
    }
}


