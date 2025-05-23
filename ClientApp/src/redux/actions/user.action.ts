import { userService } from '../../services/index';
import { userConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { projectActions } from './project.action';
import { solutionActions } from './solution.action';
import { IUser, IUserRegistration } from '../../models';
import { _t } from '../../localization';
import { metaModelActions } from './metaModel.action';
import { csFunctionActions } from './csFunction.action';

export const userActions = {
    login,
    loginRedirectSuccess,
    loginLocal,
    logout,
    register
};

//const userIdMYNRSolutions = '2c5ede19-a865-44cd-9f3a-88f562dec26f'; // MYNR-Solutions 
const user01Demo = 'ec03d834-04ab-4c4e-815d-d16c9f2299d1'; // user01@mynr.io for Demo 
const user02Demo = 'c87bb04a-6fdb-4ba6-9b4e-039e4bafe2cc'; // user02@mynr.io for Demo 
const user03Demo = 'f3189da4-7f6d-44f1-be5d-537019175d4b'; // user03@mynr.io for Demo 
const user04Demo = '2ec79cc0-2bcd-47e2-b37a-c3390c495e58'; // user04@mynr.io for Demo 
const user05Demo = 'd9371e55-0c78-40eb-81b0-d3bacf8f2a29'; // user05@mynr.io for Demo 
const user06Demo = '9710f7b7-c1ea-4d4c-8a54-3fd042ddb9b3'; // user06@mynr.io for Demo 
const user07Demo = '11598bf9-b832-4ba1-9944-f51fd7f00d54'; // user07@mynr.io for Demo 
const user08Demo = 'f1146a61-9120-48d0-a384-0ab12c631a87'; // user08@mynr.io for Demo 
const user09Demo = '6372bb70-06c3-4bfb-854b-9d186bebb62d'; // user09@mynr.io for Demo 
const user10Demo = '477dddbf-fa6c-4db4-943c-0e26fc20b1fa'; // user10@mynr.io for Demo 
const userIdListForAuthorization: String[] = [
    user01Demo,
    user02Demo,
    user03Demo,
    user04Demo,
    user05Demo,
    user06Demo,
    user07Demo,
    user08Demo,
    user09Demo,
    user10Demo
];

/**
 * Login a user with username and password
 *
 * @returns {Function} Async action func
 */
function login(): Function {
    return async (dispatch: Function) => {
        dispatch(loginRequested());

        await userService.login();
    };

    function loginRequested() {
        return { type: userConstants.LOGIN_REQUEST };
    }
}


function loginRedirectSuccess(eventpayload: any): Function {

    return async (dispatch: Function) => {

        if (eventpayload.accessToken) {
            dispatch(loginRequested());

            const [response, user, jwt] = await userService.loginRedirectSuccess(eventpayload.accessToken);

            if (!response.success) {
                dispatch(loginFailed(response.errors));
            } else {

                dispatch(loginSuccess(user, jwt));
                dispatch(projectActions.getProjectList(user.id));
                dispatch(solutionActions.getSolutions());
                dispatch(metaModelActions.getPublicMetaModels());
                dispatch(metaModelActions.getPrivateMetaModels());
                dispatch(csFunctionActions.getCsFunctionList());

                dispatch(alertActions.show(_t('welcome'), alertConstants.SUCCESS));
            }
        }
    }

    function loginRequested() {
        return { type: userConstants.LOGIN_REQUEST };
    }
    function loginFailed(errors: string | string[] | undefined) {
        return { type: userConstants.LOGIN_FAILURE, loginErrors: errors };
    }
    function loginSuccess(user: any, jwt: any) {
        let isSimpleAuthorizationActive: boolean = true;
        if(userIdListForAuthorization.find(x => x === (user as IUser).id)){
            isSimpleAuthorizationActive = false;
        };
        // console.log("user-id", (user as IUser).id);
        // console.log("isSimpleAuthorizationActive", isSimpleAuthorizationActive);
        return { type: userConstants.LOGIN_SUCCESS, user, jwt, isSimpleAuthorizationActive };
    }
}



/**
 * Try to login a user based on local storage token
 *
 * @returns {Function} Async action func
 */
function loginLocal(): Function {
    return async (dispatch: Function) => {
        dispatch(loginLocalRequested());
        if (!await userService.loginLocal()) {
            dispatch(loginLocalFailed());
        }
    };
    function loginLocalRequested() {
        return { type: userConstants.LOGIN_LOCAL_STORAGE_REQUEST };
    }
    function loginLocalFailed() {
        return { type: userConstants.LOGIN_LOCAL_STORAGE_FAILURE };
    }
}

/**
 * Logout a user (webservice + local)
 *
 *@returns {object} Action object
 */
function logout(): any {
    return async (dispatch: Function) => {
        await userService.logout();
        dispatch({ type: userConstants.LOGOUT });
    };
}

/**
 * Register a user
 *
 * @param {IUserRegistration} userData User registration dto
 * @returns {Function} Async action func
 */
function register(userData: IUserRegistration): Function {
    return async (dispatch: Function) => {
        dispatch(registerRequested(userData));

        const response = await userService.register(userData);
        if (!response.success) {
            dispatch(registerFailed(response.errors));
        } else {
            dispatch(registerSuccess());
            dispatch(
                alertActions.show(
                    _t('registration_success'),
                    alertConstants.SUCCESS
                )
            );
        }
    };

    function registerRequested(userData: IUserRegistration) {
        return { type: userConstants.REGISTER_REQUEST, userData };
    }
    function registerFailed(errors: string | string[] | undefined) {
        return { type: userConstants.REGISTER_FAILURE, loginErrors: errors };
    }
    function registerSuccess() {
        return { type: userConstants.REGISTER_SUCCESS };
    }
}