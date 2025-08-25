// import React, { useEffect, useRef, useState } from 'react';
// import Button from 'devextreme-react/button';
// import { useSelector } from 'react-redux';
// import { _t } from '../../../../localization';
// import { LoginIndicator } from './loginIndicator';
// import styles from './loginForm.module.scss';
// import LogoPlanet from '../../../../assets/mynr_logoPlanet_white_default.png';
// import LogoMynr from '../../../../assets/mynr_logo.png';
// import logo from '../../../../assets/mynr_logo.png';
// import landingPage from '../../../../assets/login-page/landing_page.svg';

// interface LoginFormProps {
//     onLoginClick: () => Promise<void>;
// }

// interface RootState {
//     authentication: {
//         loginErrors: string[];
//         loggingIn: boolean;
//     };
// }

// const LoginForm: React.FC<LoginFormProps> = ({ onLoginClick }) => {
//     const containerRef = useRef<HTMLDivElement>(null);
//     const [currentYear] = useState(new Date().getFullYear());
//     const [loginSize, setLoginSize] = useState({ transform: 'scale(1.0)' });
    
//     const { loggingIn } = useSelector((state: RootState) => state.authentication);

//     const calculateScale = () => {
//         if (!containerRef.current) return;

//         const { offsetHeight, offsetWidth } = containerRef.current;
//         const heightScale = offsetHeight > 450 ? offsetHeight / 450 : 1;
//         const widthScale = offsetWidth > 675 ? offsetWidth / 675 : 1;

//         if (offsetHeight * 1.5 <= offsetWidth) {
//             setLoginSize({ transform: `scale(${heightScale})` });
//         } else {
//             setLoginSize({ transform: `scale(${widthScale})` });
//         }
//     };

//     useEffect(() => {
//         calculateScale();
//         window.addEventListener('resize', calculateScale);
        
//         return () => {
//             window.removeEventListener('resize', calculateScale);
//         };
//     }, []);

//     const handleLoginClick = async () => {
//         await onLoginClick();
//     };

//     console.log(loggingIn)

//     if (loggingIn) {
//         return <LoginIndicator src={logo} />;
//     }

//     return (
//         <div className={styles['page-container']} ref={containerRef}>
//             <button className={styles['top-right-button']}
//                 onClick={() => window.location.href = 'https://www.mynr.io/'}
//             >
//                 <img src={landingPage} alt="Landing Page Logo" />
//             </button>

//             <div className={styles['left-half-image']}>
//                 <img src={LogoPlanet} alt="Logo Planet" />
//             </div>

//             <div className={styles['center-content']} style={loginSize}>
//                 <img className={styles['mynr-logo']} src={LogoMynr} alt="Logo Mynr" />
//                 <div className={styles['big-text']}>{_t('welcome_to_mynr')}</div>
//                 <div className={styles['small-text']}>{_t('mynr_motto')}</div>
//                 <button
//                     className={styles['login-button']}
//                     onClick={handleLoginClick}
//                 >
//                     {_t('start')}
//                 </button>
//             </div>

//             <div className={styles['copyright-text']}>
//                 <p>Copyright &copy; {currentYear} MYNR</p>
//             </div>
//         </div>
//     );
// };

// export { LoginForm };


import React from 'react';
import { _t } from '../../../../localization';
import { LoginIndicator } from './loginIndicator';
import logo from '../../../../assets/mynr_logo.png';

interface LoginFormProps {
}

export const LoginForm: React.FC<LoginFormProps> = () => {
    return <LoginIndicator src={logo}/>;
};