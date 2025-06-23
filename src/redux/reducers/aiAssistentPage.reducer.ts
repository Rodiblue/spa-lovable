import OpenAI from 'openai';
import { aiAssistentConstants } from '../actions/constants.action';

export enum EAiAssistentResponseType {
    NEED_CALL,
    LOADING,
    ERROR,
    FINISHED,
    NONE,
}

export interface IChartHistoryElement {
    request: string;
    response: {
        answer: string;
        script: string;
        type: EAiAssistentResponseType,
        data: any[];
    };
};

export interface IAssistentData {
    openAI: OpenAI;
    lastScript: string;
};

interface IAiAssistentPageState {
    chartHistory: {value: IChartHistoryElement[]};
    thread: {value: OpenAI.Beta.Threads.Thread | undefined, function_id: string};
    //
    isAiAssistentPopupVisible: boolean;
    isLoading: boolean;
    aiAssistentData: IAssistentData;
    // selectedAIAssistentCsFunction: ICsFunction | undefined;
    selectedThread: {id: string, name: string;};
    selectedAction: string;
};

const initialState: IAiAssistentPageState = {
    chartHistory:{value: []},
    thread: {value: undefined, function_id: ''},
    //
    isAiAssistentPopupVisible: false,
    isLoading: false,
    aiAssistentData: {
        openAI: new OpenAI({apiKey: '', dangerouslyAllowBrowser: true}),
        lastScript: '',
    },
    selectedThread: {id: '', name: '',},
    selectedAction: '',
};

export function aiAssistentPage(state = initialState, action: any) {
    switch (action.type) {
        case aiAssistentConstants.UPDATE_THREAD:
            return {...state, thread: action.thread};
        case aiAssistentConstants.REFRESH_CHART_HISTORY:
            const new_chart_history: {value: IChartHistoryElement[]} = {value: state.chartHistory.value};
            return {...state, chartHistory: new_chart_history};
        //
        case aiAssistentConstants.UPDATE_IS_AI_ASSISTENT_POPUP_VISIBLE:
            return {...state, isAiAssistentPopupVisible: action.isAiAssistentPopupVisible}
        case aiAssistentConstants.UPDATE_IS_LOADING:
            return {...state, isLoading: action.isLoading};
        case aiAssistentConstants.UPDATE_SELECTED_THREAD:
            return {...state, selectedThread: action.selectedThread};
        default:
            return state;
    }
};