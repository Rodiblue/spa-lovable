import React from 'react';
import styles from './workflowProcess.module.scss';
import { ChartSection } from '../../components/pages/workflowProcessPage/chartSection/chartSection';
import { ResultSection } from '../../components/pages/workflowProcessPage/resultSection/resultSection';
import { RootState } from '../../redux/reducers';
import { useSelector } from 'react-redux';
import { AddTable } from '../../components/pages/workflowProcessPage/resultSection/components/addTable/addTable';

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
    const [isAddTableVisible, setIsAddTableVisible] = React.useState<boolean>(false);


    const errorComponent = (): JSX.Element => {
        return <div>Error</div>;
    };

    const dataComponent = (): JSX.Element => {
        return <>
            <ChartSection/>
            <ResultSection
                setIsAddTableVisible={setIsAddTableVisible}
            />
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

    // const AddTableComponent = React.useMemo(() => {
    //     if (isAddTableVisible) {
    //         return (
    //             <AddTable
    //                 isAddTableVisible={isAddTableVisible}
    //                 setIsAddTableVisible={setIsAddTableVisible}
    //             />
    //         );
    //     }
    //     else {
    //         return (
    //             <></>
    //         );
    //     }
    // }, [isAddTableVisible]);

    React.useEffect(() => {
        if (isChartCreated) {
            setContentType(EContentType.DATA);
        }
        else {
            setContentType(EContentType.LOADING);
        }
    }, [isChartCreated]);
    
    const handleClick = (e: MouseEvent) => {
        console.log('CLICK')
        console.log((e.target as Element).id)
    };
    
    React.useEffect(() => {
        document.addEventListener('click', handleClick);
        return () => {
            document.removeEventListener('click', handleClick);
        };
    }, []);

    return (
        <div className={styles['workflow-process-page']}>
            {contentComponent()}
            <AddTable
                isAddTableVisible={isAddTableVisible}
                setIsAddTableVisible={setIsAddTableVisible}
            />
        </div>
    );
};