import { alertConstants } from '../actions/constants.action';
import { v5 as uuidv5 } from 'uuid'; // For version 5

export function alert(state = {}, action: any) {
    switch (action.type) {
        case alertConstants.SUCCESS:
            return {
                id: generateId(action.message),
                type: 'success',
                message: action.message
            };
        case alertConstants.ERROR:
            return {
                id: generateId(action.message),
                type: 'error',
                message: action.message
            };
        case alertConstants.CLEAR:
            return {};
        default:
            return state;
    }
}


function generateId(message: string) {
    const NAMESPACE = '637f398c-c01c-4c55-9ce7-7ce36d6fd292';
    return uuidv5(new Date().toUTCString() + message, NAMESPACE);
}