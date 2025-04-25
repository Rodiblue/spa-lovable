import List from 'devextreme-react/list';
import './NavigationMenu.scss';

const navigation = [
    {
        id: 'home',
        text: 'Home',
        icon: 'home',
        path: '/'
    },
    {
        id: 'dashboard',
        text: 'Dashboard',
        icon: 'chart',
        path: '/dashboard'
    },
    {
        id: 'settings',
        text: 'Settings',
        icon: 'preferences',
        path: '/settings'
    }
    // Add more navigation items as needed
];

export const NavigationMenu = () => {
    const renderItem = (item: any) => {
        return (
            <div className="menu-item">
                <i className={`dx-icon-${item.icon}`}></i>
                <span className="menu-item-text">{item.text}</span>
            </div>
        );
    };

    const onItemClick = (e: any) => {
        console.log('Navigation clicked:', e.itemData.path);
        // Handle navigation here
    };

    return (
        <div className="navigation-menu">
            <List
                dataSource={navigation}
                itemRender={renderItem}
                onItemClick={onItemClick}
                focusStateEnabled={false}
                activeStateEnabled={false}
            />
        </div>
    );
};