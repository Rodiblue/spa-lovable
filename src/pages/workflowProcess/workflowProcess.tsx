import React from 'react';
import styles from './workflowProcess.module.scss';
import { ChartSection } from '../../components/pages/workflowProcessPage/chartSection/chartSection';
import { ResultSection } from '../../components/pages/workflowProcessPage/resultSection/resultSection';

interface IWorkflowProcessProps {
}

export const WorkflowProcessPage: React.FC<IWorkflowProcessProps> = () => {
    return (
        <div className={styles['workflow-process-page']}>
            {true ?
                <>
                    <ChartSection/>
                    <ResultSection/>
                </>
                :
                <div>Error</div>
            }
        </div>
    );
};