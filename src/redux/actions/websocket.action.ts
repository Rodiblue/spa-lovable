import { _t } from '../../localization';
import { ISocketMessage } from '../../signalr';
import { utcDatetimeToLocalTime } from '../../utils/datetime';
import { dataGraphActions, fileManagerActions, userdatabaseActions, websocketConstants, workspaceActions } from '../actions';
import { store } from '../store';
import { alertActions } from './alert.action';
import { mappingActions } from './mapping.action';

export const websocketActions = {
    messageReceived,
    socketConnected,
    socketDisconnected,
    clearSocketMessages
};

function messageReceived(message: ISocketMessage) {
    return async (dispatch: Function) => {

        const messageTranslated = _t(message.i18nKey) !== '' ? _t(message.i18nKey) : message.message;
        const time = utcDatetimeToLocalTime(message.timestamp);
        dispatch(socketMessageReceived(time, messageTranslated));

        switch (message.type) {
            case 'EVENT_DB_CREATED':
                await dispatch(socketEventDBCreated(message));
                break;
            case 'EVENT_FUNCTION_FINISHED':
                dispatch(socketEventFunctionSuccess(message));
                break;
            case 'EVENT_IMPORT_FINISHED':
                dispatch(socketEventImportSuccess(message));
                break;
            case 'EVENT_IMPORT_ERROR':
                dispatch(socketEventImportError(message));
                break;
            case 'EVENT_CREATE_DB_ERROR':
                dispatch(socketEventDBCreateError(message));
                break;
            case 'EVENT_FUNCTION_ERROR':
                dispatch(socketEventFunctionError(message));
                break;
            case 'EVENT_DATASOURCE_UPDATE':
                dispatch(socketEventDatasourceUpdate(message));
                break;
            case 'EVENT_DATASOURCE_UPDATE_ERROR':
                dispatch(socketEventDatasourceUpdateError(message));
                break;
            default:
                break;
        }

    };
}

function clearSocketMessages() {
    return { type: websocketConstants.SOCKET_MESSAGE_CLEAR };
}

function socketConnected() {
    return { type: websocketConstants.SOCKET_CONNECTED };
}

function socketDisconnected() {
    return { type: websocketConstants.SOCKET_DISCONNECTED };
}

function socketMessageReceived(timestamp: string, message: string) {
    console.log(`${timestamp} - ${message}`)
    return { type: websocketConstants.SOCKET_MESSAGE_RECEIVED, timestamp, message };
}

// #region function events

function socketEventFunctionSuccess(message: ISocketMessage) {
    console.log(message)
    return (dispatch: Function) => {
        dispatch(alertActions.success(_t(message.i18nKey)));
        console.log('message.i18nKey', message.i18nKey);
        // dispatch additional function actions....
        dispatch(dataGraphActions.graphFunctionRunSuccessful(message.workspaceId, false));
        dispatch(userdatabaseActions.getUserdatabaseForWorkspace(message.workspaceId));
        dispatch({type: websocketConstants.UPDATE_SOKET, });
    };
}

function socketEventFunctionError(message: ISocketMessage) {
    return (dispatch: Function) => {
        if ('' !== _t(message.i18nKey)) {
            dispatch(alertActions.error(_t(message.i18nKey)));
        }
        dispatch(alertActions.error(message.message));

    };
}

// #endregion

// #region import events

function socketEventImportSuccess(message: ISocketMessage) {
    return (dispatch: Function) => {
        dispatch(alertActions.success(_t(message.i18nKey)));
        dispatch(mappingActions.importMappingDataSuccess(message.workspaceId));
    };
}

function socketEventImportError(message: ISocketMessage) {
    return (dispatch: Function) => {
        if ('' !== _t(message.i18nKey)) {
            dispatch(alertActions.error(_t(message.i18nKey)));
        }
        dispatch(alertActions.error(message.message));

        dispatch(mappingActions.importMappingDataFailed(message.workspaceId, message.message));
    };
}

// #endregion

// #region db creation events

function socketEventDBCreated(message: ISocketMessage) {
    return async (dispatch: Function) => {
        // Call other domain actions, e.g. workspace
        // dispatch(alertActions.success('Socket message:' + message.message));

        // refresh selected workspace, because workspace.model.hasDataServiceDB will be changed
        // this enables previously disabled menu entries in header.tsx
        const state = store.getState();
        const project: any = state.appData.selectedProject ?? null;
        const workspace: any = state.appData.selectedWorkspace ?? null;

        if (project && workspace && workspace.id === message.workspaceId) {
            await dispatch(workspaceActions.refreshSelectedWorkspace(message.userId, project, workspace));
        }
    };
}

function socketEventDBCreateError(message: ISocketMessage) {
    return async (dispatch: Function) => {

        if ('' !== _t(message.i18nKey)) {
            dispatch(alertActions.error(_t(message.i18nKey)));
        }
        dispatch(alertActions.error(message.message));

        // refresh selected workspace, because workspace.model.isFinal will be reset by server
        const state = store.getState();
        const project: any = state.appData.selectedProject ?? null;
        const workspace: any = state.appData.selectedWorkspace ?? null;

        if (project && workspace && workspace.id === message.workspaceId) {
            await dispatch(workspaceActions.refreshSelectedWorkspace(message.userId, project, workspace));
        }
    };
}

// #endregion

// #region file status update events

function socketEventDatasourceUpdate(message: ISocketMessage) {
    return async (dispatch: Function) => {
        // Always refresh files of selectedProject, regardless of projectId in FileStatusUpdateEvent!
        // Change of selected project always means refresh of its file list.
        const state = store.getState();
        const project: any = state.appData.selectedProject ?? null;
        await dispatch(fileManagerActions.loadFilesAsync(project.id, false));
    };
}

function socketEventDatasourceUpdateError(message: ISocketMessage) {
    return (dispatch: Function) => {
        if ('' !== _t(message.i18nKey)) {
            dispatch(alertActions.error(_t(message.i18nKey)));
        }
        dispatch(alertActions.error(message.message));
    };
}


// #endregion