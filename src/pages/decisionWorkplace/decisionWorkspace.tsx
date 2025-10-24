import React from 'react';
import styles from './decisionWorkspace.module.scss';
import { GlobalDecisionPool } from '../../components/pages/decisionWorkspace/globalDecisionPool/globalDecisionPool';
import { ImpactPage } from '../../components/pages/decisionWorkspace/impact-simulation/impact';
import PlayIcon from '../../assets/icons/play-icon.svg?react';
import ImpactViewCharts from '../../assets/impact-page/impact-view-charts-icon.svg?react';
import ImpactViewTable from '../../assets/impact-page/impact-view-table-icon.svg?react';
import { TabButton } from '../../components/pages/decisionWorkspace/impact-simulation/components/tab-button/tabButton';

enum Tabs {
    CHARTS = 0,
    TABLE = 1
}

interface IDecisionWorkspaceProps {};

enum EDecisionWorkspaceContentType {
    WORKFLOW_ANALYSIS = 'WORKFLOW_ANALYSIS',
    GLOBAL_DECISION_POOL = 'GLOBAL_DECISION_POOL',
    IMPACT_SIMULATION = 'IMPACT_SIMULATION'
}


export const DecisionWorkspace: React.FC<IDecisionWorkspaceProps> = () => {
    // STATE
    const [contentType, setContentType] = React.useState<EDecisionWorkspaceContentType>(EDecisionWorkspaceContentType.GLOBAL_DECISION_POOL);
    const [impactViewTab, setImpactViewTab] = React.useState<Tabs>(Tabs.CHARTS);
    
    // Use useRef to store the handler to avoid state update issues
    const impactRunHandlerRef = React.useRef<(() => void) | null>(null);

    const onTabButtonClick = (contentType: EDecisionWorkspaceContentType) => {
        setContentType(contentType);
    };

    const setImpactRunHandlerCallback = (handler: () => void) => {
        impactRunHandlerRef.current = handler;
    };

    const handleRun = () => {
        if (impactRunHandlerRef.current) {
            impactRunHandlerRef.current();
        }
    };

    const renderContent = () => {
        switch (contentType) {
            case EDecisionWorkspaceContentType.WORKFLOW_ANALYSIS:
                return <div>Workflow Analysis Content</div>;
            case EDecisionWorkspaceContentType.GLOBAL_DECISION_POOL:
                return <GlobalDecisionPool />;
            case EDecisionWorkspaceContentType.IMPACT_SIMULATION:
                return <ImpactPage tabSelection={impactViewTab} onRunClick={setImpactRunHandlerCallback} />;
            default:
                return null;
        }
    };

    return (
        <div className={styles['decision-workspace']}>
            <div className={styles['tools-row']}>
                <div className={styles['content-row']}>
                    <div className={styles['content']}>
                        <button className={`${styles['tab-button']}${contentType === EDecisionWorkspaceContentType.WORKFLOW_ANALYSIS ? ` ${styles['selected']}` : ''}`}
                            onClick={() => onTabButtonClick(EDecisionWorkspaceContentType.WORKFLOW_ANALYSIS)}
                        >Workflow analysis</button>
                        <button className={`${styles['tab-button']}${contentType === EDecisionWorkspaceContentType.GLOBAL_DECISION_POOL ? ` ${styles['selected']}` : ''}`}
                            onClick={() => onTabButtonClick(EDecisionWorkspaceContentType.GLOBAL_DECISION_POOL)}
                        >Global Decision pool</button>
                        <button className={`${styles['tab-button']}${contentType === EDecisionWorkspaceContentType.IMPACT_SIMULATION ? ` ${styles['selected']}` : ''}`}
                            onClick={() => onTabButtonClick(EDecisionWorkspaceContentType.IMPACT_SIMULATION)}
                        >Impact simulation</button>
                        {contentType === EDecisionWorkspaceContentType.IMPACT_SIMULATION && (
                            <button 
                                className={`${styles['tab-button']} ${styles['run-button']}`}
                                onClick={handleRun}
                            >
                                Run
                                <PlayIcon className={styles['play-icon']} />
                            </button>
                        )}
                    </div>
                </div>
                {contentType === EDecisionWorkspaceContentType.IMPACT_SIMULATION && (
                    <div className={styles['impact-controls']}>
                        <div className={styles['impact-view-tabs']}>
                            <TabButton onClick={() => setImpactViewTab(Tabs.CHARTS)} selected={impactViewTab === Tabs.CHARTS}>
                                <ImpactViewCharts/>
                            </TabButton>
                            <TabButton onClick={() => setImpactViewTab(Tabs.TABLE)} selected={impactViewTab === Tabs.TABLE}>
                                <ImpactViewTable/>
                            </TabButton>
                        </div>
                    </div>
                )}
            </div>
            <div className={styles['content-row']}>
                {renderContent()}
            </div>
        </div>
    );
};