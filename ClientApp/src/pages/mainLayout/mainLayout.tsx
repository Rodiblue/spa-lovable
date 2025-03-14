import React, { useState, useCallback } from 'react';
import { Drawer, ScrollView } from 'devextreme-react';
import './mainLayout.scss';

const MainLayout: React.FC = () => {
    /* STATES */
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  
  const toggleDrawer = useCallback(() => {
    setIsDrawerOpen(prevState => !prevState);
  }, []);

  const navigationItems = [
    { id: 1, text: 'Home', icon: 'home' },
    { id: 2, text: 'Products', icon: 'product' },
    { id: 3, text: 'Sales', icon: 'money' },
    { id: 4, text: 'Customers', icon: 'user' },
    { id: 5, text: 'Reports', icon: 'chart' },
    { id: 6, text: 'Settings', icon: 'preferences' }
  ];

  const renderNavigationContent = () => {
    return (
      <div className="navigation-menu">
        <div className="menu-header">
          <h2>Application</h2>
        </div>
        <div className="menu-items">
          {navigationItems.map(item => (
            <div key={item.id} className="menu-item">
              <i className={`dx-icon-${item.icon}`}></i>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="main-layout">
      <div className="header">
        <button 
          className="menu-button" 
          onClick={toggleDrawer}
        >
          <i className="dx-icon-menu"></i>
        </button>
        <div className="header-title">My Application</div>
      </div>
      
      <Drawer
        opened={isDrawerOpen}
        openedStateMode="shrink"
        position="left"
        revealMode="slide"
        component={renderNavigationContent}
        closeOnOutsideClick={false}
        height="100%"
      >
        <div className="content">
          <ScrollView 
            className="scrollable-content"
            direction="both"
            showScrollbar="onHover"
          >
          </ScrollView>
        </div>
      </Drawer>
    </div>
  );
};

export default MainLayout;
