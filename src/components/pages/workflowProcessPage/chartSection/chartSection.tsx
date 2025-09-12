import React from 'react';
import styles from './chartSection.module.scss';
// import { InputSection } from './components/inputSection/inputSection';
import { Chart } from './components/chart/chart';

interface IChartSectionProps {
}

export const ChartSection: React.FC<IChartSectionProps> = () => {
    // STATE
    // const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);

    // const test = async () => {
    //     const testTable: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'prototype_agentic_workflow_routing');
    //     console.log(selectedWorkspace!.id);
    //     console.log(testTable);
    // };
    
    return (
        <div className={styles['chart-section']}>
            <Chart/>
            {/* <InputSection/> */}
        </div>
    );
};