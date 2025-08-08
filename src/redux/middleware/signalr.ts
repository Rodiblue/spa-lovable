import { Middleware } from 'redux';
import rootReducer from '../reducers';
import { wsConnection, ISocketMessage } from '../../signalr';
import { csFunctionActions, websocketActions } from '../actions';
import { bindActionCreators } from 'redux';
import { FunctionAnswer } from '../reducers/csFunction.reducer';

type RootState = ReturnType<typeof rootReducer>;


const createSocketMiddleware = () => {

    const middleware: Middleware<{}, RootState> = storeApi => next => async action => {
        // const state = storeApi.getState() // correctly typed as RootState
        const actionResult: any = action;

        const signalR = wsConnection.getInstance();

        const actions = bindActionCreators({
            messageReceived: websocketActions.messageReceived,
            socketConnected: websocketActions.socketConnected,
            socketDisconnected: websocketActions.socketDisconnected,
            aiCsFuncUpdateStep: csFunctionActions.aiCsFuncUpdateStep,
            aiCsFuncUpdateError: csFunctionActions.aiCsFuncUpdateError,
            updateLastFunctionCall: csFunctionActions.updateLastFunctionCall,
            updateLastFunctionCallMessage: csFunctionActions.updateLastFunctionCallMessage,
        }, storeApi.dispatch);

        switch (actionResult.type) {

            // USER_LOGIN_SUCCESS -> connect to websocket
            case 'USER_LOGIN_SUCCESS': {

                console.log('signal-R signal start', actionResult.socketConnected);

                await signalR.start(actions.socketConnected);


                signalR.getConnection().on('ReceiveMessage', (message: ISocketMessage) => {
                    // action aufrufen! und dann dispatch

                    console.log('signal-R signal on connection');
                    console.log(message);
                    console.log(storeApi.getState().csFunctions.csWsFunctions);
                    if (message.type === 'EVENT_FUNCTION_FINISHED') {
                        actions.aiCsFuncUpdateStep();
                        actions.updateLastFunctionCall({functionId: message.functionId, answer: FunctionAnswer.EXECUTED});
                    }
                    else if (message.type === 'EVENT_FUNCTION_ERROR') {
                        actions.aiCsFuncUpdateError();
                        actions.updateLastFunctionCall({functionId: message.functionId, answer: FunctionAnswer.ERROR});
                    }
                    actions.updateLastFunctionCallMessage(message);
                    actions.messageReceived(message);

                    console.log('signal-R signal message', message);
                });

                signalR.getConnection().onreconnected(actions.socketConnected);
                signalR.getConnection().onreconnecting(actions.socketDisconnected);
                signalR.getConnection().onclose(actions.socketDisconnected);

                break;
            }
            // USER_LOGOUT -> disconnect
            case 'USER_LOGOUT': {
                await signalR.stop(actions.socketDisconnected);
                break;
            }
            // EXAMPLE FOR SENDING TO WEBSOCKET VIA action
            //    case "SEND_WEBSOCKET_MESSAGE": {
            //        signalR.getConnection().send('serverMethodName', action.payload);
            //        return;
            //    }

        };

        return next(action);

    };

    return middleware;

};

export { createSocketMiddleware };