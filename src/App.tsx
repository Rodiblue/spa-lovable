import { useEffect } from 'react';
import { connect, useSelector } from 'react-redux';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './App.scss';
import { MainLayout } from './pages/mainLayout/mainLayout';
import { localeActions } from './redux/actions/locale.action';
import { userActions } from './redux/actions/user.action';
import LoginPage from './pages/login/login';
import { IJwt, IUser, IUserRegistration } from './models';
import { API } from './api';
import { RootState } from './redux/reducers';
import { StatsigProvider, useStatsigUser, useStatsigClient } from "@statsig/react-bindings";

import { licenseKey } from './devextreme-license';
import config from 'devextreme/core/config';


import './themes/dx.fluent.custom-scheme/dx.fluent.custom-scheme.css';

interface IAppProps {
  loggedIn: boolean;
  user: IUser;
  jwt: IJwt;
  logIn: () => Promise<void>;
  loginRedirectSuccess: (eventPayload: any) => void;
  logInLocal: () => Promise<void>;
  logOut: () => Promise<void>;
  register: (registration: IUserRegistration) => Promise<void>;
  setLocale: (locale: string) => void;
}

config({
  licenseKey
});

function App({
  loggedIn,
  logIn,
  loginRedirectSuccess,
  logInLocal,
  logOut,
  register,
  setLocale,
  ...props
}: IAppProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { loggingIn } = useSelector((state: RootState) => state.authentication);
  const { client } = useStatsigClient();
  const { user, updateUserSync } = useStatsigUser();

  const handleLoginClick = async () => {
    await logIn();
  };

  useEffect(() => {
    // Set initial locale
    setLocale(navigator.language);

    // Register API handlers
    API.registerLoginRedirectSuccessHandler(loginRedirectSuccess);
    API.registerUnauthorizedHandler(logOut);

    // Attempt local login
    logInLocal();
  }, []);

  useEffect(() => {
    if (location.pathname === '/login') {
      if (!loggingIn) {
        handleLoginClick();
      }
    }
  }, [location])

  useEffect(() => {
    if (loggedIn) {
      navigate('/main');
      //
      if (user.userID !== undefined && props.user.id !== user.userID) {
        client.checkGate('test');
        updateUserSync({ userID: props.user.id });
      }
    }
  }, [loggedIn])

  return (
    <Routes>
      {loggedIn ? (
        <Route path="/*" element={
          <StatsigProvider
            sdkKey={'secret-XLdCI7ho2eEaR6U5MvFJCdLXlvomWXemGa30vrmXazs'}
            user={{ userID: props.user.id }}
            // loadingComponent={<div>Loading...</div>}
          >
            <MainLayout />
          </StatsigProvider>
        }>
        </Route>
      ) : (
        <Route path="/*" element={<LoginPage {...props} logIn={logIn} register={register} />} />
      )}
      {/* <Route path="*" element={<Navigate to={loggedIn ? "/" : "/login"} replace />} /> */}
    </Routes>
  );
}

// Redux connection
interface StateProps {
  loggedIn: boolean;
  user: IUser;
  jwt: IJwt;
}

interface DispatchProps {
  logIn: () => Promise<void>;
  loginRedirectSuccess: (eventPayload: any) => void;
  logInLocal: () => Promise<void>;
  logOut: () => Promise<void>;
  register: (registration: IUserRegistration) => Promise<void>;
  setLocale: (locale: string) => void;
}

function mapStateToProps(state: RootState): StateProps {
  const { loggedIn, user, jwt } = state.authentication;
  return {
    loggedIn: loggedIn ?? false,
    user,
    jwt
  };
}

function mapDispatchToProps(dispatch: any): DispatchProps {
  return {
    logIn: () => dispatch(userActions.login()),
    loginRedirectSuccess: (eventPayload: any) => dispatch(userActions.loginRedirectSuccess(eventPayload)),
    logInLocal: () => dispatch(userActions.loginLocal()),
    logOut: () => dispatch(userActions.logout()),
    register: (registration: IUserRegistration) => dispatch(userActions.register(registration)),
    setLocale: (locale: string) => dispatch(localeActions.setLocale(locale))
  };
}

const connectedApp = connect<StateProps, DispatchProps, {}, RootState>(
  mapStateToProps,
  mapDispatchToProps
)(App);

export { connectedApp as App };
