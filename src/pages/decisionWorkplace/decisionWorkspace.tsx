import React from 'react';
import styles from './decisionWorkspace.module.scss';
import { GlobalDecisionPool } from '../../components/pages/decisionWorkspace/globalDecisionPool/globalDecisionPool';
import { ImpactPage } from '../../components/pages/decisionWorkspace/impact-simulation/impact';

interface IDecisionWorkspaceProps {};

enum EDecisionWorkspaceContentType {
    WORKFLOW_ANALYSIS = 'WORKFLOW_ANALYSIS',
    GLOBAL_DECISION_POOL = 'GLOBAL_DECISION_POOL',
    IMPACT_SIMULATION = 'IMPACT_SIMULATION'
}

export const DecisionWorkspace: React.FC<IDecisionWorkspaceProps> = () => {
    // STATE
    const [contentType, setContentType] = React.useState<EDecisionWorkspaceContentType>(EDecisionWorkspaceContentType.GLOBAL_DECISION_POOL);

    const onTabButtonClick = (contentType: EDecisionWorkspaceContentType) => {
        setContentType(contentType);
    };

    const renderContent = () => {
        switch (contentType) {
            case EDecisionWorkspaceContentType.WORKFLOW_ANALYSIS:
                return <div>Workflow Analysis Content</div>;
            case EDecisionWorkspaceContentType.GLOBAL_DECISION_POOL:
                return <GlobalDecisionPool />;
            case EDecisionWorkspaceContentType.IMPACT_SIMULATION:
                return <ImpactPage />;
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
                    </div>
                </div>
            </div>
            <div className={styles['content-row']}>
                {renderContent()}
            </div>
        </div>
    );
};