interface MenuComponent {
    state: {
        isMenuOpened: boolean;
        minMenuSize: number;
        preInitCssFix?: boolean;
    };
    setState: (state: any) => void;
}

export function menuPreInitPatch(component: MenuComponent) {
    const { isMenuOpened, minMenuSize } = component.state;
    component.state.preInitCssFix = true;
    return {
        get cssClass() {
            if (isMenuOpened || minMenuSize === 0) {
               return '';
            }

            return (component.state.preInitCssFix ? ' pre-init-blink-fix' : '');
        },

        onReady() {
            if (isMenuOpened) {
                return;
            }

            setTimeout(() => {
                component.setState({ preInitCssFix: false });
            });
        }
    };
}
