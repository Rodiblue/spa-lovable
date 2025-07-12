import React from 'react';
import './mainLayout.scss';
import styles from './mainLayout.module.scss';
import { Routes, Route } from 'react-router-dom';
import { Header } from '../../components/pages/mainLayout/header/header';
import { SideMenu } from '../../components/pages/mainLayout/sideMenu/sideMenu';
import { MainPage } from '../main/main';
import { WorkplacePage } from '../workplace/workplace';

export const MainLayout: React.FC = () => {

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