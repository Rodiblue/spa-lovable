import axios from 'axios';
import { IUserRegistration } from '../../models';

const extendApi = (api: any) => {

    // AUTHENTICATION

    api.login = async (username: string, password: string) => {
        // Login with MSAL
        await api.auth.login('loginRedirect');
    };

    api.registerLoginRedirectSuccessHandler = (handler: Function) => {
        api.auth.registerLoginSuccessHandler(handler);
    };

    api.logout = async () => {
        // call /Dashboard/signout-oidc to logout from ASP app!
        await axios.get('Dashboard/signout-oidc', { baseURL: `${import.meta.env.VITE_BASE_URL}` });
        await api.auth.logout();
        api.clearJwt();
    };

    api.signin_callback = async () => {
        const response = await axios.get('users/signin-callback');
        return response;
    };

    api.getAccessToken = async () => {
        const token = await api.auth.getApiTokenRedirect();

        if (token) {
            api.configureJwt(token);
        }
        return token;
    };

    api.hasAccount = () => api.auth.hasAccount();

    // USERS

    api.createUser = async (user: IUserRegistration) => {
        const response = await axios.post('users', user);
        return response;
    };

    api.updateUser = async (user: any) => { // @todo define dto object
        const response = await axios.put(`users/${user.id}`, user);
        return response;
    };

    api.deleteUser = async (userId: string) => { // @todo define dto object
        const response = await axios.delete(`users/${userId}`);
        return response;
    };

    return api;

};


export { extendApi as extendUserApi };