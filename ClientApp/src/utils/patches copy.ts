interface MenuComponent {
    state: {
        isMenuOpened: boolean;
        minMenuSize: number;
        preInitCssFix?: boolean;
        menuMode: 'shrink' | 'overlap' | 'push';
        menuRevealMode: 'expand' | 'slide';
        isShaderEnabled: boolean;
    };
    setState: React.Dispatch<React.SetStateAction<MenuComponent['state']>>;
}

export function menuPreInitPatch(component: MenuComponent) {
    const { isMenuOpened, minMenuSize } = component.state;
    
    // Initialize preInitCssFix if not set
    if (!component.state.preInitCssFix) {
        component.setState(prev => ({ ...prev, preInitCssFix: true }));
    }

    return {
        get cssClass(): string {
            if (isMenuOpened || minMenuSize === 0) {
                return '';
            }

            return component.state.preInitCssFix ? ' pre-init-blink-fix' : '';
        },

        onReady(): void {
            if (isMenuOpened) {
                return;
            }

            setTimeout(() => {
                component.setState(prev => ({ ...prev, preInitCssFix: false }));
            });
        }
    };
}
