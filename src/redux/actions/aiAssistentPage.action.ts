import OpenAI from 'openai';
import { aiAssistentConstants } from './constants.action';

export const aiAssistentPageActions = {
    updateThread,
    refreshChartHistory,
    //
    updateIsAiAssistentPopupVisible,
    updateIsLoading,
    updateSelectedThread,
};

// function updateGraphComponent (graphComponent: GraphComponent) {
//     return async(dispatch: Function) => {
//         dispatch({type: discoverGraphsConstants.UPDATE_GRAPH_COMPONENT, graphComponent})
//     }
// };

function updateThread (thread: {value: OpenAI.Beta.Threads.Thread | undefined, function_id: string}) {
    return async(dispatch: Function) => {
        dispatch({type: aiAssistentConstants.UPDATE_THREAD, thread});
    }
};

function refreshChartHistory () {
    const is_refreshed: boolean = true;
    return async(dispatch: Function) => {
        dispatch({type: aiAssistentConstants.REFRESH_CHART_HISTORY, is_refreshed});
    }
};

//

function updateIsAiAssistentPopupVisible (isAiAssistentPopupVisible: boolean) {
    return async(dispatch: Function) => {
        dispatch({type: aiAssistentConstants.UPDATE_IS_AI_ASSISTENT_POPUP_VISIBLE, isAiAssistentPopupVisible});
    }
};

function updateIsLoading (isLoading: boolean) {
    return async(dispatch: Function) => {
        dispatch({type: aiAssistentConstants.UPDATE_IS_LOADING, isLoading});
    }
};

function updateSelectedThread (selectedThread: {id: string, name: string;}) {
    return async(dispatch: Function) => {
        dispatch({type: aiAssistentConstants.UPDATE_SELECTED_THREAD, selectedThread});
    }
};


