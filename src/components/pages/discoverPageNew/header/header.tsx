import React from 'react';
import styles from './header.module.scss';
import { ReactComponent as DecisionPoolIcon } from './../../../assets/icons-categories/default-icons/decision-pool-1-icon.svg';
import { ReactComponent as ArrowLeftIcon } from './../../../assets/icons-categories/default-icons/arrow-left-icon.svg';
import { useDispatch, useSelector } from 'react-redux';
import { aiAssistentPageActions, decisionPoolConstants, discoverGraphsActions } from '../../../redux/actions';
import { RootState } from '../../../redux/reducers';
import { ReactComponent as AiAssistantRobotIcon } from './../../../assets/icons-categories/default-icons/ai-robot-icon-16x16.svg';

interface IHeaderProps {

}

export const Header: React.FC<IHeaderProps> = (props) => {
    // REDUX
    // STATE
        const is_graph_selection_popup_visible: boolean = useSelector((state: RootState) => state.discoverGraphs.is_graph_selection_popup_visible);
    // ACTIONS
    const dispatch = useDispatch();
    const updateDecisionPoolVisible = (decision_pool_visible: boolean) => {
        dispatch({type: decisionPoolConstants.UPDATE_DECISION_POOL_VISIBLE, decision_pool_visible});
    };
    const updateGraphSelectionPopupVisible = (is_graph_selection_popup_visible: boolean) => {
        dispatch(discoverGraphsActions.updateIsGraphSelectionPopupVisible(is_graph_selection_popup_visible));
    }
    const updateIsAiAssistentPopupVisible = (isAiAssistentPopupVisible: boolean) => {
        dispatch(aiAssistentPageActions.updateIsAiAssistentPopupVisible(isAiAssistentPopupVisible));
    };

    return (
        <>
            <div className={styles['page-header']}>
                <div className={styles['page-header-area']}>
                    <div className={styles['left-part']}>
                        {!is_graph_selection_popup_visible
                            ?
                            <button className={styles['back-to-select-function-button']}
                                onClick={(e: any) => {updateGraphSelectionPopupVisible(true)}}
                            >
                                <ArrowLeftIcon/>
                            </button>
                            :
                            null
                        }
                        <div className={styles['header-page-title']}>Discover</div>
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