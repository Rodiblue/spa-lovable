import React, { useState, useEffect } from 'react';
import Drawer from 'devextreme-react/drawer';
import ScrollView from 'devextreme-react/scroll-view';
import { sizes, subscribe, unsubscribe } from '../../utils/media-query';
import { menuPreInitPatch } from '../../utils/patches';
import './mainLayout.scss';
import styles from './mainLayout.module.scss';
import { Routes, Route } from 'react-router-dom';
import { SideNavigationMenu } from '../../components/pages/mainLayout/sideNavigationMenu/sideNavigationMenu';
import { Header } from '../../components/pages/mainLayout/header/header';
import { SideMenu } from '../../components/pages/mainLayout/sideMenu/sideMenu';
import { routes } from '../../app-routes';
import { MainPage } from '../main/main';
import { WorkplacePage } from '../workplace/workplace';
import { Overview } from '../overview';

type DrawerConfig = {
    menuMode: 'overlap' | 'shrink' | 'push';
    menuRevealMode: 'slide' | 'expand';
    minMenuSize: number;
    isShaderEnabled: boolean;
};

// Configuration
const menuItems = [
    { id: 1, text: 'Home', path: '/home' },
    { id: 2, text: 'About', path: '/about' },
    { id: 3, text: 'Contact', path: '/contact' }
];

const userMenuItems = [
    { id: 'profile', text: 'Profile' },
    { id: 'logout', text: 'Logout' }
];

const user = {
    name: 'John Doe',
    email: 'john@example.com'
};

// Custom hook for drawer configuration
const useDrawerConfig = () => {
    const [config, setConfig] = useState<DrawerConfig>({
        menuMode: 'shrink',
        menuRevealMode: 'expand',
        minMenuSize: 56,
        isShaderEnabled: true
    });

    useEffect(() => {
        const updateConfig = () => {
            const isXSmall = sizes()['screen-x-small'];
            const isLarge = sizes()['screen-large'];

            setConfig({
                menuMode: 'shrink',
                menuRevealMode: 'expand',
                minMenuSize: isXSmall ? 0 : 56,
                isShaderEnabled: !isLarge
            });
        };

        subscribe(updateConfig);
        return () => unsubscribe(updateConfig);
    }, []);

    return config;
};

export const MainLayout: React.FC = () => {
    const [isMenuOpened, setIsMenuOpened] = useState(false);
    const drawerConfig = useDrawerConfig();
    
    // Create a component object for menuPreInitPatch
    const menuComponent = {
        state: {
            isMenuOpened,
            minMenuSize: drawerConfig.minMenuSize,
            preInitCssFix: false
        },
        setState: (newState: any) => {
            if (newState.preInitCssFix !== undefined) {
                menuComponent.state.preInitCssFix = newState.preInitCssFix;
            }
        }
    };
    
    const menuPatch = menuPreInitPatch(menuComponent);

    return (
        <div className={styles['main-layout']}>
            <SideMenu/>
            <div className={styles['body']}>
                <Header/>
                <div className={styles['content']}>
                    <Routes>
                        <Route 
                            path={'/space_selection'} 
                            element={<MainPage/>} 
                        />
                        <Route
                            path={'/sphere/:sphere_name/analysis/:analysis_name/workplace'} 
                            element={<WorkplacePage/>} 
                        />
                        <Route 
                            path={'/main'} 
                            element={<MainPage/>} 
                        />
                        <Route 
                            path={'/sphere/:sphere_name/analysis/:analysis_name/overview'}
                            element={<Overview/>}
                        />
                    </Routes>
                </div>
            </div>
        </div>
        // <div className={'side-nav-outer-toolbar'}>
        //     <Drawer
        //         className={`${menuPatch.cssClass} drawer-container ${isMenuOpened ? 'expanded' : 'shrunk'}`}
        //         position={'before'}
        //         closeOnOutsideClick={closeDrawer}
        //         openedStateMode={drawerConfig.menuMode}
        //         revealMode={drawerConfig.menuRevealMode}
        //         minSize={drawerConfig.minMenuSize}
        //         maxSize={260}
        //         shading={drawerConfig.isShaderEnabled}
        //         opened={isMenuOpened}
        //         render={() => (
        //             <SideNavigationMenu
        //                 toggleMenu={toggleMenu}
        //                 isMenuOpened={isMenuOpened}
        //                 items={menuItems}
        //                 compactMode={!isMenuOpened}
        //                 selectedItem={'/home'}
        //                 className={'dx-swatch-additional'}
        //                 onItemClick={handleItemClick}
        //                 userMenuItems={userMenuItems}
        //                 user={user}
        //             />
        //         )}
        //     >
        //         <div className="main-content">
        //             <ScrollView className={'with-footer'}>
        //                 <div className={'content'}>
        //                     <Routes>
        //                         <Route path="/*" element={<h1>Main Content Area</h1>} />
        //                         <Route path="*" element={<></>} />
        //                     </Routes>
        //                 </div>
        //             </ScrollView>
        //         </div>
        //     </Drawer>
        // </div>
    );
};