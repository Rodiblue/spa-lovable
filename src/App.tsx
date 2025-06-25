import { useEffect } from 'react';
import { bindActionCreators } from '@reduxjs/toolkit/react';
import { connect } from 'react-redux';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import './App.scss';
import { MainLayout } from './pages/mainLayout/mainLayout';
import { localeActions } from './redux/actions/locale.action';
import { userActions } from './redux/actions/user.action';
import LoginPage from './pages/login/login';
import { IJwt, IUser, IUserRegistration } from './models';
import { API } from './api';
import { RootState } from './redux/reducers';

import { licenseKey } from './devextreme-license';
import config from 'devextreme/core/config';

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
  useEffect(() => {
    // Set initial locale
    setLocale(navigator.language);

    // Register API handlers
    API.registerLoginRedirectSuccessHandler(loginRedirectSuccess);
    API.registerUnauthorizedHandler(logOut);

    // Attempt local login
    logInLocal();

  }, [setLocale, loginRedirectSuccess, logOut, logInLocal]);

  useEffect(() => {
    navigate('/main');
  }, [loggedIn])

  return (
    <Routes>
      {loggedIn ? (
        <Route path="/*" element={<MainLayout />} />
      ) : (
        <Route path="/*" element={<LoginPage {...props} logIn={logIn} register={register} />} />
      )}
      <Route path="*" element={<Navigate to={loggedIn ? "/" : "/login"} replace />} />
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
