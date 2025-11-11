import React from 'react';
import './mainLayout.scss';
import styles from './mainLayout.module.scss';
import { Routes, Route } from 'react-router-dom';
import { Header } from '../../components/pages/mainLayout/header/header';
import { SideMenu } from '../../components/pages/mainLayout/sideMenu/sideMenu';
import { WorkplacePage } from '../workplace/workplace';
import { WorkflowProcessPage } from '../workflowProcess/workflowProcess';
import WorkflowProcessPageManager from '../../components/pages/workflowProcessPage/workflowProcessPageManager/workflowProcessPageManager';
import { DecisionWorkspace } from '../decisionWorkplace/decisionWorkspace';
import { GlobalDecisionPoolManager } from '../../components/pages/decisionWorkspace/globalDecisionPool/components/globalDecisionPoolManager';
import { StreeringCockpitPage } from '../steeringCockpit/steeringCockpit';
import { ProductOverviewPage } from '../productOverview/productOverview';
import { ProductOverviewManager } from '../../components/pages/productOverview/productOverviewManager';
import { EntitySheets } from '../../components/pages/entitySheets/entitySheets';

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
                            element={<></>} 
                        />
                        <Route
                            path={'/sphere/:sphere_name/analysis/:analysis_name/workplace'} 
                            element={<WorkplacePage/>} 
                        />
                        <Route
                            path={'/sphere/:sphere_name/analysis/:analysis_name/product-overview'} 
                            element={<ProductOverviewPage/>}
                        />
                        <Route 
                            path={'/main'} 
                            element={<></>} 
                        />
                        <Route
                            path={'/sphere/:sphere_name/analysis/:analysis_name/workflow-process'} 
                            element={<WorkflowProcessPage/>} 
                        />                     
                        <Route
                            path={'/sphere/:sphere_name/analysis/:analysis_name/steering-cockpit'} 
                            element={<StreeringCockpitPage/>} 
                        />
                        <Route
                            path={'/sphere/:sphere_name/analysis/:analysis_name/decision-workspace'} 
                            element={<DecisionWorkspace/>} 
                        />
                    </Routes>
                </div>
            </div>
            <WorkflowProcessPageManager/>
            <GlobalDecisionPoolManager/>
            <ProductOverviewManager/>
            <EntitySheets/>
        </div>
    );
};