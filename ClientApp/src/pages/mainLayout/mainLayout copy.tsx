import React, { useEffect, useState, useCallback } from 'react';
import Drawer from 'devextreme-react/drawer';
import ScrollView from 'devextreme-react/scroll-view';
import { sizes, subscribe, unsubscribe } from '../../utils/media-query';
import { menuPreInitPatch } from '../../utils/patches';
import './mainLayout.scss';

interface DrawerConfig {
    menuMode: 'shrink' | 'overlap' | 'push';
    menuRevealMode: 'expand' | 'slide';
    minMenuSize: number;
    isShaderEnabled: boolean;
    isMenuOpened: boolean;
}

interface MainPageProps {
    // Add any props if needed in the future
}

const MainLayoutCopy: React.FC<MainPageProps> = () => {
    const [isMenuOpened, setIsMenuOpened] = useState(false);
    const [drawerConfig, setDrawerConfig] = useState<DrawerConfig>({
        menuMode: 'shrink',
        menuRevealMode: 'expand',
        minMenuSize: 56,
        isShaderEnabled: true,
        isMenuOpened: false
    });

    const menuPatch = React.useRef(menuPreInitPatch({ state: drawerConfig, setState: setDrawerConfig }));

    const updateDrawer = useCallback(() => {
        const isXSmall = sizes()['screen-x-small'];
        const isLarge = sizes()['screen-large'];

        setDrawerConfig({
            menuMode: 'shrink',
            menuRevealMode: 'expand',
            minMenuSize: isXSmall ? 0 : 56,
            isShaderEnabled: !isLarge,
            isMenuOpened
        });
    }, [isMenuOpened]);

    useEffect(() => {
        subscribe(updateDrawer);
        return () => unsubscribe(updateDrawer);
    }, [updateDrawer]);

    const closeDrawer = useCallback(() => {
        if (!drawerConfig.isShaderEnabled || !isMenuOpened) {
            return false;
        }

        setIsMenuOpened(false);
        return true;
    }, [drawerConfig.isShaderEnabled, isMenuOpened]);

    return (
        <div className="side-nav-outer-toolbar">
            <Drawer
                className={menuPatch.current.cssClass}
                position="before"
                closeOnOutsideClick={closeDrawer}
                openedStateMode={drawerConfig.menuMode}
                revealMode={drawerConfig.menuRevealMode}
                minSize={drawerConfig.minMenuSize}
                maxSize={260}
                shading={drawerConfig.isShaderEnabled}
                opened={isMenuOpened}
                template="menu"
                style={{ marginTop: '0px' }}
            >
                <ScrollView className="with-footer">
                    <div className="content">
                        {/* Add your content here */}
                    </div>
                </ScrollView>
            </Drawer>
        </div>
    );
};

export default MainLayoutCopy;