import { bindActionCreators } from '@reduxjs/toolkit/react';
import './App.css'
import { MainLayout } from './pages/mainLayout/mainLayout';
import { localeActions } from './redux/actions/locale.action';
import { userActions } from './redux/actions/user.action';
import { connect } from 'react-redux';

function App() {

  return (
    <MainLayout />
  )
}

// REACT-REDUX CONNECTION

function mapStateToProps(state: any) {
  const { loggedIn, user, jwt, isSimpleAuthorizationActive } = state.authentication;

  return {
      loggedIn,
      user,
      jwt,
      isSimpleAuthorizationActive
  };
}


function mapDispatchToProps(dispatch: any) {
  return bindActionCreators({
      logIn: userActions.login,
      loginRedirectSuccess: userActions.loginRedirectSuccess,
      logInLocal: userActions.loginLocal,
      logOut: userActions.logout,
      register: userActions.register,
      setLocale: localeActions.setLocale
  }, dispatch);
}

const connectedApp = connect(mapStateToProps, mapDispatchToProps)(App);
export { connectedApp as App };
