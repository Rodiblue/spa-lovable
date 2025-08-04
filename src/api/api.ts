/* eslint-disable no-underscore-dangle */
import axios, { InternalAxiosRequestConfig } from 'axios';
import { AuthModule } from '../auth';
import { extendApi } from './extensions/';


axios.defaults.baseURL = `${import.meta.env.VITE_API_BASE_URL}`;
axios.defaults.responseType = 'json';
axios.defaults.headers.post['Content-Type'] = 'application/json';

// eslint-disable-next-line @typescript-eslint/naming-convention
const CancelToken = axios.CancelToken;
const source = CancelToken.source();

// Add a request interceptor
// This gets added after successful login and fetches token
// on each request (but mostly responding from MSAL cache), thus keeping
// token up-to-date via refresh token
const requestInterceptor = async (config: InternalAxiosRequestConfig<any>): Promise<InternalAxiosRequestConfig<any>> => {

    await API.getAccessToken();

    return config;
};

const errorInterceptor = (error: any) => {
    if (error.response) {
        return error.response;
    }
    return Promise.reject(error);
};


axios.interceptors.response.use(((response) => response), (error) => {

    const originalRequest = error.config;

    // unauthorized => call unauthorized handler, which will propably log you out
    if (originalRequest && !originalRequest._retry && error.response && (error.response.status === 401 || error.response.status === 403)) {
        source.cancel('Operation canceled');
        API.handleUnauthorized();
    }

    if (error.response) {
        return error.response;
    }

    return Promise.reject(error);
});




let API: any = {

    auth: new AuthModule(),

    currentAccessToken: '',

    interceptorId: null,

    // JWT
    configureJwt: async (accessToken: string) => {
        if (accessToken !== API.currentAccessToken) {
            API.currentAccessToken = accessToken;
            axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
            await API.handleTokenUpdate(accessToken);
        }
    },

    clearJwt: () => {
        delete axios.defaults.headers.common['Authorization'];
    },

    addRequestInterceptor: () => {
        if (!API.interceptorId) {
            API.interceptorId = axios.interceptors.request.use(requestInterceptor, errorInterceptor);
        }
    },

    removeRequestInterceptor: () => {
        if (API.interceptorId) {
            axios.interceptors.request.eject(API.interceptorId);
            API.interceptorId = null;
        }
    },

    // UNAUTHORIZED

    // empty method, please overwrite to handle unauthorized responses!
    handleUnauthorized: () => { },

    registerUnauthorizedHandler: (handler: Function) => {
        API.handleUnauthorized = handler;
    },

    // TOKEN UPDATE
    handleTokenUpdate: () => { },

    registerTokenUpdateHandler: (handler: Function) => {
        API.handleTokenUpdate = handler;
    }
};

// Add API methods for user, project, etc.
const extendedAPI = extendApi(API);

export { extendedAPI as API };