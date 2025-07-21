import { LogoutForm } from '../../components/pages/login/logoutForm/logoutForm';
import { PasswordRecoveryForm } from '../../components/pages/login/passwordRecoveryForm/passwordRecoveryForm';
import { RegisterForm } from '../../components/pages/login/registerForm/registerForm';
import { Routes, Route, Navigate } from 'react-router-dom';
import { IUserRegistration } from '../../models';
import { LoginForm } from '../../components/pages/login/loginForm/loginForm';

interface LoginPageProps {
    logIn: () => Promise<void>;
    register: (registration: IUserRegistration) => Promise<void>;
    [key: string]: any; // For any additional props that might be passed
}

const LoginPage: React.FC<LoginPageProps> = (props) => (
    <Routes>
        {/* <Route 
            path="/"
            element={<LoginForm/>} 
        /> */}
        <Route 
            path="/login" 
            element={<LoginForm/>} 
        />
        {/* <Route 
            path="/loginprocessing" 
            element={<LoginForm/>} 
        /> */}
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
            element={<Navigate to="/login" replace={false} />} 
        />
    </Routes>
);

export default LoginPage;