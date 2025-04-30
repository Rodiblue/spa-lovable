import React from 'react';
import Drawer from 'devextreme-react/drawer';
import ScrollView from 'devextreme-react/scroll-view';
import { sizes, subscribe, unsubscribe } from '../../utils/media-query';
import { menuPreInitPatch } from '../../utils/patches';
import './mainLayout.scss';
import { SideNavigationMenu } from '../../components/pages/mainLayout/sideNavigationMenu/sideNavigationMenu';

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
    isExpanded: boolean;
}

// eslint-disable-next-line @typescript-eslint/naming-convention
class MainLayout extends React.Component<IMainPageProps, IMainPageState> {

    menuPatch: any;

    constructor(props: IMainPageProps) {
        super(props);
        this.state = {
            isMenuOpened: true,
            temporaryMenuOpened: false,
            ...this.drawerConfig,
            current_place: '',
            isExpanded: false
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

    toggleMenu = () => {
        console.log("TOGGLE");
        this.setState(prevState => ({
            isExpanded: !prevState.isExpanded,
            isMenuOpened: true
        }));
    };

    renderMenu = () => {
        return (
            <SideNavigationMenu
                toggleMenu={() => this.setState({ isMenuOpened: !this.state.isMenuOpened })}
                isMenuOpened={this.state.isMenuOpened}
                items={[
                    { id: 1, text: 'Home', path: '/home' },
                    { id: 2, text: 'About', path: '/about' },
                    { id: 3, text: 'Contact', path: '/contact' }
                ]}
                compactMode={!this.state.isMenuOpened}
                selectedItem={'/home'}
                className={'dx-swatch-additional'}
                onItemClick={(path) => console.log('Clicked:', path)}
                userMenuItems={[
                    { id: 'profile', text: 'Profile' },
                    { id: 'logout', text: 'Logout' }
                ]}
                user={{ name: 'John Doe', email: 'john@example.com' }}
            />
        );
    };

    render() {
        const {
            isMenuOpened,
            menuMode,
            isShaderEnabled,
            menuRevealMode,
            minMenuSize,
            isExpanded
        } = this.state;

        return (
            <div className={'side-nav-outer-toolbar'}>
                <Drawer
                    className={`${this.menuPatch.cssClass} drawer-container ${isExpanded ? 'expanded' : 'shrunk'}`}
                    position={'before'}
                    closeOnOutsideClick={this.closeDrawer}
                    openedStateMode={menuMode}
                    revealMode={menuRevealMode}
                    minSize={minMenuSize}
                    maxSize={260}
                    shading={isShaderEnabled}
                    opened={isMenuOpened}
                    render={this.renderMenu}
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