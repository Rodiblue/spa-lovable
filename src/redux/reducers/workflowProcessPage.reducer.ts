import { workflowProcessPageCanstants } from "../actions";

export interface IElementType {
    workflow_id: number;
    workflow_section: string;
    section_level_1: string;
    section_level_2: string;
    section_level_2_value: any;
    output_format: number;
    request_response_key: number;
}

export interface IChartSectionElement {
    requestText: string,
    requestData: IElementType[];
}

interface IWorkflowProcessPageState {
    requestText: string;
    chartSectionData: IChartSectionElement[],
    resultSectionData: IElementType[],
    isLoading: boolean;
    isChartCreted: boolean;
}

const initialState: IWorkflowProcessPageState = {
    requestText: '',
    chartSectionData: [],
    resultSectionData: [],
    isLoading: false,
    isChartCreted: false,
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
        default:
            return state;
    }
}