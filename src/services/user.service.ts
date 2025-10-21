import { API, ApiResult, handleResponse } from '../api/';
import { IUser, IUserRegistration } from '../models';

export const userService = {
    login,
    loginRedirectSuccess,
    loginLocal,
    logout,
    register
};


/**
 * Register a user, create account
 *
 * @param {IUserRegistration} userData User registration dto
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function register(userData: IUserRegistration): Promise<ApiResult> {
    const response = await API.createUser(userData);
    const result = handleResponse(response);
    return result;
}


/**
 * Login a user, receive JWT and userdata
 *
 * @returns {Promise<ApiResult>} Result of request as ApiResult
 */
async function login(): Promise<void> {

    // B2C Login (popup)
    await API.login();

}

async function loginRedirectSuccess(token: string) {

    // B2C access token
    API.configureJwt(token);

    // Send request to /api/users/signin-callbackco
    const response = await API.signin_callback();
    const result = handleResponse(response);
    console.log(result)
    let user: any, jwt: any;

    // On success, return user data in response
    if (result.success) {
        user = result.data;

        // login successful if there's a jwt token in the response
        if (!user.token || !user.expires || !user.user || !isValidUser(user.user)) {
            result.errors = ['Response not valid: ' + JSON.stringify(user)];
            result.success = false;
        } else {
            jwt = {
                token: user.token,
                expires: user.expires
            };
            await API.addRequestInterceptor();
        }

    }
    return [result, user.user ?? null, jwt ?? null];
}


/**
 * Check if user still has valid token and user object in local storage
 *
 * @returns {ApiResult} Result of (simulated!) request as ApiResult
 */
async function loginLocal(): Promise<boolean> {

    // try and get msal account-info, i.e.
    // check if local cache has account
    const hasAccount = API.hasAccount();

    if (hasAccount) {
        // retrieve token to check if cached account still valid
        // in case of successfull token acquisition, the event callback
        // registered via AuthModule.registerLoginSuccessHandler will be called
        await API.getAccessToken();
    }

    return hasAccount;
}

function isValidUser(user: IUser) {
    return (typeof user.id === 'string'
        && typeof user.email === 'string'
        && typeof user.firstname === 'string'
        && typeof user.lastname === 'string');
}


/**
 * Logout a user:
 *  1. Delete token in server backend
 *  2. Remove token from API configuration
 *  2. Delete token + userdata from local storage
 *
 * @returns {void}
 */
async function logout(): Promise<void> {
    API.removeRequestInterceptor();
    await API.logout();
}
