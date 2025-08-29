import React from 'react';
import styles from './workflowProcess.module.scss';
import { ChartSection } from '../../components/pages/workflowProcessPage/chartSection/chartSection';
import { ResultSection } from '../../components/pages/workflowProcessPage/resultSection/resultSection';
import { RootState } from '../../redux/reducers';
import { useSelector } from 'react-redux';

interface IWorkflowProcessProps {
}

enum EContentType {
    LOADING = 'loading',
    DATA = 'data',
    ERROR = 'error'
}

export const WorkflowProcessPage: React.FC<IWorkflowProcessProps> = () => {
    // REDUX
    const isChartCreated = useSelector((state: RootState) => state.workflowProcessPage.isChartCreted);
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
        return <>
            <div className={styles['loading']}>
                <div className={styles['loading-spinner']}></div>
                <span>Loading...</span>
            </div>
        </>;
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
        if (isChartCreated) {
            setContentType(EContentType.DATA);
        }
        else {
            setContentType(EContentType.LOADING);
        }
    }, [isChartCreated]);

    return (
        <div className={styles['workflow-process-page']}>
            {contentComponent()}
        </div>
    );
};