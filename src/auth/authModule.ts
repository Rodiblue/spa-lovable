import { EventMessage, PublicClientApplication, SilentRequest, Configuration, LogLevel, AccountInfo, InteractionRequiredAuthError, RedirectRequest, PopupRequest, EndSessionRequest, EventType, AuthenticationResult, SsoSilentRequest } from '@azure/msal-browser';
// import { UIManager } from "./UIManager";

/**
 * Configuration class for @azure/msal-browser:
 * https://azuread.github.io/microsoft-authentication-library-for-js/ref/msal-browser/modules/_src_config_configuration_.html
 */
const MSAL_CONFIG: Configuration = {
    auth: {
        clientId: `${import.meta.env.VITE_AUTH_CLIENT_ID}`, // This is the ONLY mandatory field; everything else is optional.
        authority: `${import.meta.env.VITE_AUTH_SIGNIN_AUTHORITY}`, // Choose sign-up/sign-in user-flow as your default.
        knownAuthorities: [`${import.meta.env.VITE_AUTH_AUTHORITY_DOMAIN}`], // You must identify your tenant's domain as a known authority.
        redirectUri: `${import.meta.env.VITE_AUTH_REDIRECT_URI}`, // defaults to application start page
        postLogoutRedirectUri: `${import.meta.env.VITE_AUTH_POST_LOGOUT_REDIRECT_URI}`,
        navigateToLoginRequestUrl: false
    },
    cache: {
        cacheLocation: 'sessionStorage', // Configures cache location. "sessionStorage" is more secure, but "localStorage" gives you SSO.
        storeAuthStateInCookie: false // If you wish to store cache items in cookies as well as browser cache, set this to "true".
    },
    system: {
        loggerOptions: {
            logLevel: import.meta.env.VITE_ENVIRONMENT === 'production' ? LogLevel.Warning : LogLevel.Warning,
            loggerCallback: (level, message, containsPii) => {
                if (containsPii) {
                    return;
                }
                switch (level) {
                    case LogLevel.Error:
                        console.error(message);
                        return;
                    case LogLevel.Info:
                        console.info(message);
                        return;
                    case LogLevel.Verbose:
                        console.debug(message);
                        return;
                    case LogLevel.Warning:
                        console.warn(message);
                        return;
                }
            }
        }
    }
};

/**
 * AuthModule for application - handles authentication in app.
 */
export class AuthModule {

    private myMSALObj: PublicClientApplication; // https://azuread.github.io/microsoft-authentication-library-for-js/ref/msal-browser/classes/_src_app_publicclientapplication_.publicclientapplication.html
    private account?: AccountInfo | null; // https://azuread.github.io/microsoft-authentication-library-for-js/ref/msal-common/modules/_src_account_accountinfo_.html
    private loginRedirectRequest: RedirectRequest; // https://azuread.github.io/microsoft-authentication-library-for-js/ref/msal-browser/modules/_src_request_redirectrequest_.html
    private loginRequest: PopupRequest; // https://azuread.github.io/microsoft-authentication-library-for-js/ref/msal-browser/modules/_src_request_popuprequest_.html
    private silentLoginRequest: SsoSilentRequest;
    private apiAccessRedirectRequest: RedirectRequest;
    private apiAccessRequest: PopupRequest;
    private silentApiAccessRequest: SilentRequest; // https://azuread.github.io/microsoft-authentication-library-for-js/ref/msal-browser/modules/_src_request_silentrequest_.html
    private isLoginInProgress: boolean = false;


    constructor() {
        this.myMSALObj = new PublicClientApplication(MSAL_CONFIG);
        
        // Initialize MSAL before using it
        this.myMSALObj.initialize().then(() => {
            // call handleRedirectPromise, set handleResponse as handler
            this.loadAuthModule();
            this.myMSALObj.enableAccountStorageEvents();
        }).catch(error => {
            console.error('MSAL initialization failed:', error);
        });

        this.loginRequest = {
            // API scope only contained because of MSAL bug
            // cf. https://github.com/AzureAD/microsoft-authentication-library-for-js/issues/2315
            scopes: [`${import.meta.env.VITE_AUTH_API_SCOPES}`, 'openid', 'offline_access', 'profile', 'email']
        };

        this.loginRedirectRequest = {
            ...this.loginRequest,
            redirectStartPage: window.location.href
        };

        this.apiAccessRequest = {
            scopes: [`${import.meta.env.VITE_AUTH_API_SCOPES}`, 'offline_access']
        };

        this.apiAccessRedirectRequest = {
            ...this.apiAccessRequest,
            redirectStartPage: window.location.href
        };

        this.silentApiAccessRequest = {
            scopes: [`${import.meta.env.VITE_AUTH_API_SCOPES}`, 'openid', 'offline_access', 'profile', 'email'],
            account: null as any,
            forceRefresh: false
        };

        this.silentLoginRequest = {
            loginHint: 'IDLAB@msidlab0.ccsctp.net'
        };

    }

    private hasLoginSuccessHandlerBeenCalled: boolean = false;

    registerLoginSuccessHandler(handler: Function) {
        this.myMSALObj.addEventCallback((message: EventMessage) => {

            if (message.eventType === EventType.LOGIN_SUCCESS || message.eventType === EventType.ACQUIRE_TOKEN_SUCCESS) {
                if (!this.hasLoginSuccessHandlerBeenCalled) {
                    handler(message.payload);
                    this.hasLoginSuccessHandlerBeenCalled = true;
                }
            }
        });
    }


    hasAccount(): boolean {
        if (!this.account) {
            this.account = this.getAccount();
        }
        return this.account !== null;
    }


    /**
     * Calls getAllAccounts and determines the correct account to sign into, currently defaults to first account found in cache.
     * TODO: Add account chooser code
     *
     * https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-common/docs/Accounts.md
     * @returns {AccountInfo | undefined} Account Information
     */
    private getAccount(): AccountInfo | null {
        // need to call getAccount here?
        const currentAccounts = this.myMSALObj.getAllAccounts();
        if (currentAccounts === null) {
            console.log('No accounts detected');
            return null;
        }

        if (currentAccounts.length > 1) {
            // Add choose account code here
            console.log('Multiple accounts detected, need to add choose account code.');
            return currentAccounts[0];
        } else if (currentAccounts.length === 1) {
            return currentAccounts[0];
        }
        return null;
    }

    /**
     * Checks whether we are in the middle of a redirect and handles state accordingly. Only required for redirect flows.
     *
     * https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-browser/docs/initialization.md#redirect-apis
     */
    async loadAuthModule(): Promise<void> {
        try {
            const response: AuthenticationResult | null = await this.myMSALObj.handleRedirectPromise();
            this.handleResponse(response);
        } catch (error) {
            console.error(error);
        }
    }

    /**
     * Handles the response from a popup or redirect. If response is null, will check if we have any accounts and attempt to sign in.
     * @param {AuthenticationResult | null} response Authentication result
     */
    handleResponse(response: AuthenticationResult | null) {
        if (response !== null) {
            this.account = response.account;
        } else {
            this.account = this.getAccount();
        }

        if (this.account) {
            // update UI, login
        }
    }

    /**
     * Calls ssoSilent to attempt silent flow. If it fails due to interaction required error, it will prompt the user to login using popup.
     */
    attemptSsoSilent() {
        this.myMSALObj.ssoSilent(this.silentLoginRequest).then(() => {
            this.account = this.getAccount();
            // UIManager.showWelcomeMessage(this.account);
        }).catch(error => {
            console.error('Silent Error: ' + error);
            if (error instanceof InteractionRequiredAuthError) {
                this.login('loginPopup');
            }
        });
    }


    /**
     * Calls loginPopup or loginRedirect based on given signInType.
     * @param {string} signInType Either 'loginPopup' or 'loginRedirect'
     */
    async login(signInType: string): Promise<void> {
        // Prevent multiple simultaneous login attempts
        if (this.isLoginInProgress) {
            console.log('Login already in progress, ignoring duplicate request');
            return;
        }

        try {
            this.isLoginInProgress = true;
            
            if (signInType === 'loginPopup') {
                let resp: AuthenticationResult = await this.myMSALObj.loginPopup(this.loginRequest);
                this.handleResponse(resp);
            } else if (signInType === 'loginRedirect') {
                await this.myMSALObj.loginRedirect(this.loginRedirectRequest);
            }
        } catch (error) {
            console.error('Login error:', error);
            // If interaction is already in progress, we can ignore this error
            // as the user is already being redirected to login
            if (error instanceof Error && error.message.includes('interaction_in_progress')) {
                console.log('Login interaction already in progress, ignoring duplicate request');
                return;
            }
            throw error;
        } finally {
            this.isLoginInProgress = false;
        }
    }

    /**
     * Logs out of current account.
     */
    logout(): void {
        const logOutRequest: EndSessionRequest = {
            account: this.account
        };

        // this.myMSALObj.logoutPopup(logOutRequest);
        this.myMSALObj.logoutRedirect(logOutRequest);
    }

    /**
     * Gets the token to read user profile data from MS Graph silently, or falls back to interactive redirect.
     * @returns {Promise} Promise of getTokenRedirect request
     */
    async getApiTokenRedirect(): Promise<string | undefined> {
        if (this.account) {
            this.silentApiAccessRequest.account = this.account!;
            return await this.getTokenRedirect(this.silentApiAccessRequest, this.apiAccessRedirectRequest);
        }
    }

    /**
     * Gets the token to read user profile data from MS Graph silently, or falls back to interactive popup.
     * @returns {Promise} Promise of getTokenPopup request
     */
    async getApiTokenPopup(): Promise<string | undefined> {
        if (this.account) {
            this.silentApiAccessRequest.account = this.account;
            return await this.getTokenPopup(this.silentApiAccessRequest, this.apiAccessRequest);
        }
    }

    /**
     * Gets a token silently, or falls back to interactive popup.
     * @param {SilentRequest} silentRequest Request object
     * @param {PopupRequest} interactiveRequest Request object
     * @returns {Promise} Promise of acquireTokenSilent or acquireTokenPopup request
     */
    private async getTokenPopup(silentRequest: SilentRequest, interactiveRequest: PopupRequest): Promise<string | undefined> {
        try {
            const response: AuthenticationResult = await this.myMSALObj.acquireTokenSilent(silentRequest);
            return response.accessToken;
        } catch (e) {
            if (e instanceof InteractionRequiredAuthError) {
                return this.myMSALObj.acquireTokenPopup(interactiveRequest).then((resp) => resp.accessToken).catch((err) => {
                    console.error(err);
                    return undefined;
                });
            } else {
                console.error(e);
            }
        }
    }

    /**
     * Gets a token silently, or falls back to interactive redirect.
     * @param {SilentRequest} silentRequest Request object
     * @param {RedirectRequest} interactiveRequest Request object
     * @returns {Promise} Promise of acquireTokenSilent or acquireTokenRedirect request
     */
    private async getTokenRedirect(silentRequest: SilentRequest, interactiveRequest: RedirectRequest): Promise<string | undefined> {
        try {
            const response: AuthenticationResult = await this.myMSALObj.acquireTokenSilent(silentRequest);
            return response.accessToken;
        } catch (e) {
            if (e instanceof InteractionRequiredAuthError) {
                this.myMSALObj.acquireTokenRedirect(interactiveRequest).catch(console.error);
            } else {
                console.error(e);
            }
        }
    }
}
