import { alertConstants } from './constants.action';

export const alertActions = {
    show,
    success,
    error,
    clear
};

function show(message: string, type: string) {
    return { type: type, message };
}

function success(message: string) {
    return { type: alertConstants.SUCCESS, message };
}

function error(message: string) {
    return { type: alertConstants.ERROR, message };
}

function clear() {
    return { type: alertConstants.CLEAR };
}