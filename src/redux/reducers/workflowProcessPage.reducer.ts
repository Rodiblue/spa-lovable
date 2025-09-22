import { ICsFunction } from "../../models";
import { workflowProcessPageCanstants } from "../actions";

// export interface IElementType {
//     workflow_id: number;
//     workflow_section: string;
//     section_level_1: string;
//     section_level_2: string;
//     section_level_2_value: any;
//     output_format: number;
//     request_response_key: number;
// }

export interface IChartSectionElement {
    requestText: string,
    requestData: any[];
}

interface IWorkflowProcessPageState {
    requestText: string;
    chartSectionData: IChartSectionElement[],
    resultSectionData: any[],
    isLoading: boolean;
    isChartCreted: boolean;

    runSettingsFunc: ICsFunction | undefined;
    agenticTeamFunc: ICsFunction | undefined;
    agenticOperatorFunc: ICsFunction | undefined;

    threadsList: Map<string, string>; // key = thread_id, value = message_content
}

const initialState: IWorkflowProcessPageState = {
    requestText: '',
    chartSectionData: [],
    resultSectionData: [],
    isLoading: false,
    isChartCreted: true,

    runSettingsFunc: undefined,
    agenticTeamFunc: undefined,
    agenticOperatorFunc: undefined,

    threadsList: new Map(),
}

export function workflowProcessPage (state = initialState, action: any) {
    switch (action.type) {
        case workflowProcessPageCanstants.UPDATE_REQUEST_TEXT:
            return {...state, requestText: action.requestText};
        case workflowProcessPageCanstants.UPDATE_CHART_SECTION_DATA:
            return {...state, chartSectionData: action.chartSectionData};
        case workflowProcessPageCanstants.UPDATE_RESULT_SECTION_DATA:
            return {...state, resultSectionData: action.resultSectionData};
        case workflowProcessPageCanstants.UPDATE_IS_LOADING:
            return {...state, isLoading: action.isLoading};
        case workflowProcessPageCanstants.UPDATE_IS_CHART_CREATED:
            return {...state, isChartCreted: action.isChartCreted};

        case workflowProcessPageCanstants.UPDATE_RUN_SETTINGS_FUNC:
            return {...state, runSettingsFunc: action.runSettingsFunc};
        case workflowProcessPageCanstants.UPDATE_AGENTIC_TEAM_FUNC:
            return {...state, agenticTeamFunc: action.agenticTeamFunc};
        case workflowProcessPageCanstants.UPDATE_AGENTIC_OPERATOR_FUNC:
            return {...state, agenticOperatorFunc: action.agenticOperatorFunc};
        
        case workflowProcessPageCanstants.UPDATE_THREADS_LIST:
            return {...state, threadsList: action.threadsList};
        default:
            return state;
    }
}