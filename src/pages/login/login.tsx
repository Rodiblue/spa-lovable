import { WelcomePage } from '../../components/pages/login/welcomePage/welcomePage';
import { LogoutForm } from '../../components/pages/login/logoutForm/logoutForm';
import { PasswordRecoveryForm } from '../../components/pages/login/passwordRecoveryForm/passwordRecoveryForm';
import { RegisterForm } from '../../components/pages/login/registerForm/registerForm';
import { Routes, Route, Navigate } from 'react-router-dom';
import { IUserRegistration } from '../../models';

interface LoginPageProps {
    logIn: () => Promise<void>;
    register: (registration: IUserRegistration) => Promise<void>;
    [key: string]: any; // For any additional props that might be passed
}

const LoginPage: React.FC<LoginPageProps> = (props) => (
    <Routes>
        <Route 
            path="/" 
            element={<WelcomePage onLoginClick={props.logIn}/>} 
        />
        <Route 
            path="/login" 
            element={<WelcomePage onLoginClick={props.logIn}/>} 
        />
        <Route 
            path="/loginprocessing" 
            element={<WelcomePage onLoginClick={props.logIn}/>} 
        />
        <Route 
            path="/logout" 
            element={<LogoutForm />} 
        />
        <Route 
            path="/recovery" 
            element={<PasswordRecoveryForm />} 
        />
        <Route 
            path="/register" 
            element={<RegisterForm {...props} onRegisterClick={props.register} />} 
        />
        <Route 
            path="*" 
            element={<Navigate to="/login" replace />} 
        />
    </Routes>
);

/*

const LoginPage: React.FC<LoginPageProps> = (props) => (
    <Routes>
        <Route 
            path="/" 
            element={<LoginForm {...props} onLoginClick={props.logIn} />} 
        />
        <Route 
            path="/login" 
            element={<LoginForm {...props} onLoginClick={props.logIn} />} 
        />
        <Route 
            path="/loginprocessing" 
            element={<LoginForm {...props} onLoginClick={props.logIn} />} 
        />
        <Route 
            path="/logout" 
            element={<LogoutForm />} 
        />
        <Route 
            path="/recovery" 
            element={<PasswordRecoveryForm />} 
        />
        <Route 
            path="/register" 
            element={<RegisterForm {...props} onRegisterClick={props.register} />} 
        />
        <Route 
            path="*" 
            element={<Navigate to="/login" replace />} 
        />
    </Routes>
);

*/

export default LoginPage;