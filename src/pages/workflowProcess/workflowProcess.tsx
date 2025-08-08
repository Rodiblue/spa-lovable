import React from 'react';
import styles from './workflowProcess.module.scss';
import { ChartSection } from '../../components/pages/workflowProcessPage/chartSection/chartSection';
import { ResultSection } from '../../components/pages/workflowProcessPage/resultSection/resultSection';

interface IWorkflowProcessProps {
}

enum EContentType {
    LOADING = 'loading',
    DATA = 'data',
    ERROR = 'error'
}

export const WorkflowProcessPage: React.FC<IWorkflowProcessProps> = () => {
    // STATE
    const [contentType, setContentType] = React.useState<EContentType>(EContentType.LOADING);


    const errorComponent = (): JSX.Element => {
        return <div>Error</div>;
    };

    const dataComponent = (): JSX.Element => {
        return <>
            <ChartSection/>
            <ResultSection/>
        </>;
    };

    const loadingComponent = (): JSX.Element => {
        return <></>;
    };

    const contentComponent = (): JSX.Element => {
        const contentComponents = {
            loading: loadingComponent,
            data: dataComponent,
            error: errorComponent
        };
        return contentComponents[contentType]();
    };

    React.useEffect(() => {
        setContentType(EContentType.DATA);
    }, []);

    return (
        <div className={styles['workflow-process-page']}>
            {contentComponent()}
        </div>
    );
};