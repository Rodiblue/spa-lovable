import React from 'react';
import styles from './operationalWorkflowsSection.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import FolderIcon from './../../../../assets/icons/FolderSimple-24.svg?react';

interface IOperationalWorkflowsSectionProps {
}

export const OperationalWorkflowsSection: React.FC<IOperationalWorkflowsSectionProps> = () => {
    // REDUX
    const threadsList: Map<string, string> = useSelector((state: RootState) => state.workflowProcessPage.threadsList);

    const ContentComponents = (): JSX.Element[] => {
        const contentComponents: JSX.Element[] = [];
        threadsList.forEach((value: string, key: string) => {
            contentComponents.push(
                <div key={key} className={styles['data-item-container']}>
                    <div key={key} className={styles['data-item']}>
                        <div className={styles['title-row']}>
                            <div className={styles['icon-container']}><FolderIcon/></div>
                            <div className={styles['text']}>{value.substring(1).slice(0, -1)}</div>
                        </div>
                        <div className={styles['description']}>{key}</div>
                    </div>
                </div>
            );
        });
        return contentComponents;
    };

    return (
        <div className={styles['operational-workflows-section']}>
            <div className={styles['header']}>
                <div className={styles['before-part']}>
                    <div className={styles['title']}>Operational workflows</div>
                    <div className={styles['description']}>Monitor and manage your ongoing business analyses</div>
                </div>
                <div className={styles['after-part']}></div>
            </div>
            <div className={styles['content']}>
                {ContentComponents()}
            </div>
        </div>
    );
};