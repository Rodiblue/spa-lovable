
import { userConstants } from './../actions/constants.action';

let user = {};
let jwt = {};

interface IAuthenticationState {
    loggingIn: boolean;
    loggedIn: boolean;
    loginErrors: any;
    registrationSuccess: boolean;
    user: any;
    jwt: any;
    isSimpleAuthorizationActive: boolean;
}

const initialState: IAuthenticationState = {
    loggingIn: false,
    loggedIn: false,
    loginErrors: undefined,
    registrationSuccess: false,
    user: user,
    jwt: jwt,
    isSimpleAuthorizationActive: false
};

export function authentication(state = initialState, action: any) {
    switch (action.type) {
        case userConstants.LOGIN_REQUEST:
        case userConstants.LOGIN_LOCAL_STORAGE_REQUEST:
            return {
                loggingIn: true
            };
        case userConstants.LOGIN_SUCCESS:
            return {
                loggedIn: true,
                loggingIn: false,
                user: action.user,
                jwt: action.jwt,
                isSimpleAuthorizationActive: action.isSimpleAuthorizationActive
            };
        case userConstants.LOGIN_FAILURE:
            return {
                loggingIn: false,
                loggedIn: false,
                loginErrors: action.loginErrors
            };
        case userConstants.LOGIN_LOCAL_STORAGE_FAILURE:
            return {
                loggingIn: false,
                loggedIn: false
            };
        case userConstants.REGISTER_SUCCESS:
            return {
                registrationSuccess: true
            };
        case userConstants.REGISTER_FAILURE:
            return {
                registrationSuccess: false,
                loginErrors: action.loginErrors
            };
        case userConstants.LOGOUT:
            return {
                loggingIn: false,
                loggedIn: false
            };
        default:
            return state;
    }
}