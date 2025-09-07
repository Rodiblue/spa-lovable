import React from 'react';
import './mainLayout.scss';
import styles from './mainLayout.module.scss';
import { Routes, Route } from 'react-router-dom';
import { Header } from '../../components/pages/mainLayout/header/header';
import { SideMenu } from '../../components/pages/mainLayout/sideMenu/sideMenu';
import { WorkplacePage } from '../workplace/workplace';
import { WorkflowProcessPage } from '../workflowProcess/workflowProcess';
import { OverviewPage } from '../overview/overview';
import WorkflowProcessPageManager from '../../components/pages/workflowProcessPage/workflowProcessPageManager/workflowProcessPageManager';
import { DecisionWorkspace } from '../decisionWorkplace/decisionWorkspace';
import { StreeringCockpitPage } from '../steeringCockpit/steeringCockpit';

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
                            path={'/main'} 
                            element={<></>} 
                        />
                        <Route
                            path={'/sphere/:sphere_name/analysis/:analysis_name/workflow-process'} 
                            element={<WorkflowProcessPage/>} 
                        />
                        <Route 
                            path={'/sphere/:sphere_name/analysis/:analysis_name/overview'}
                            element={<OverviewPage/>}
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
        </div>
    );
};