import React from 'react';
import Drawer from 'devextreme-react/drawer';
import ScrollView from 'devextreme-react/scroll-view';
import { sizes, subscribe, unsubscribe } from '../../utils/media-query';
import { menuPreInitPatch } from '../../utils/patches';
import './mainLayout.scss';

interface IMainPageProps {
}

interface IMainPageState {
    isMenuOpened: boolean;
    temporaryMenuOpened: boolean;
    menuMode?: any;
    isShaderEnabled: boolean;
    menuRevealMode?: any;
    minMenuSize: number;
    current_place: string;
}

// eslint-disable-next-line @typescript-eslint/naming-convention
class MainLayout extends React.Component<IMainPageProps, IMainPageState> {

    menuPatch: any;

    constructor(props: IMainPageProps) {
        super(props);
        this.state = {
            isMenuOpened: false,
            temporaryMenuOpened: false,
            ...this.drawerConfig,
            current_place: '',
        };
        this.menuPatch = menuPreInitPatch(this);
    }

    setStateIfChanged(key: any, newValue: any) {
        const currentState: any = { ...this.state };
        if (newValue !== currentState[key]) {
            let newState: any = {};
            newState[key] = newValue;
            this.setState(newState);
            this.updateDrawer();
        }
    }

    componentDidMount() {
        subscribe(this.updateDrawer);
    }

    componentWillUnmount() {
        unsubscribe(this.updateDrawer);
    }

    closeDrawer = () => {
        if (!this.state.isShaderEnabled || !this.state.isMenuOpened) {
            return false;
        }

        this.setState({ isMenuOpened: false });
        return true;
    };

    updateDrawer = () => {
        this.setState({ ...this.drawerConfig });
    };

    get drawerConfig() {
        const isXSmall = sizes()['screen-x-small'];
        const isLarge = sizes()['screen-large'];

        return {
            menuMode: 'shrink',
            menuRevealMode: 'expand',
            minMenuSize: isXSmall ? 0 : 56,
            isShaderEnabled: !isLarge
        };
    }

    navigationClick = () => {
        const menu: any = !this.state.isMenuOpened
            ? {
                temporaryMenuOpened: false,
                isMenuOpened: false
            }
            : {};
        this.setState(menu);
    };

    render() {
        const {
            isMenuOpened,
            menuMode,
            isShaderEnabled,
            menuRevealMode,
            minMenuSize
        } = this.state;

        return (
            <div className={'side-nav-outer-toolbar'}>
                <Drawer
                    className={`${this.menuPatch.cssClass} drawer-container`}
                    position={'before'}
                    closeOnOutsideClick={this.closeDrawer}
                    openedStateMode={menuMode}
                    revealMode={menuRevealMode}
                    minSize={minMenuSize}
                    maxSize={260}
                    shading={isShaderEnabled}
                    opened={isMenuOpened}
                    template={'menu'}
                >
                    <div className="main-content">
                        <ScrollView className={'with-footer'}>
                            <div className={'content'}>
                                <h1>Main Content Area</h1>
                            </div>
                        </ScrollView>
                    </div>
                </Drawer>
            </div>
        );
    }

}

export { MainLayout };