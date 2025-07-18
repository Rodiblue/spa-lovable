import React from 'react';
import styles from './header.module.scss';
import { ReactComponent as DecisionPoolIcon } from './../../../assets/icons-categories/default-icons/decision-pool-1-icon.svg';
import { useDispatch } from 'react-redux';
import { ReactComponent as AiAssistantRobotIcon } from './../../../assets/icons-categories/default-icons/ai-robot-icon-16x16.svg';
import { aiAssistentPageActions, decisionPoolConstants } from '../../../redux/actions';

interface IHeaderProps {
}

export const Header: React.FC<IHeaderProps> = (props) => {
    // REDUX
    // STATE
    // ACTIONS
    const dispatch = useDispatch();
    const updateDecisionPoolVisible = (decision_pool_visible: boolean) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_VISIBLE, decision_pool_visible});
    };
    const updateIsAiAssistentPopupVisible = (isAiAssistentPopupVisible: boolean) => {
        dispatch(aiAssistentPageActions.updateIsAiAssistentPopupVisible(isAiAssistentPopupVisible));
    };

    return (
        <>
            <div className={styles['page-header']}>
                <div className={styles['page-header-area']}>
                    <div className={styles['left-part']}>
                        <div className={styles['header-page-title']}>Overview</div>
                    </div>
                    <div className={styles['right-part']}>
                        <button className={styles['ai-assistent-button']}
                            onClick={(e: any) => {updateIsAiAssistentPopupVisible(true)}}
                        >
                            <div className={styles['image-container']}>
                                <AiAssistantRobotIcon/>
                            </div>
                            <div className={styles['button-text']}>Ask AI</div>
                        </button>
                        <button className={styles['open-decision-pool-button']}
                            onClick={(e: any) => {updateDecisionPoolVisible(true)}}
                        >
                            <div className={styles['button-image-box']}>
                                <DecisionPoolIcon/>
                            </div>
                            <div className={styles['button-text']}>Decision Pool</div>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};