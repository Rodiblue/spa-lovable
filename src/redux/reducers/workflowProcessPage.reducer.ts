import { workflowProcessPageCanstants } from "../actions";

export interface IElementType {
    workflow_id: number;
    workflow_section: string;
    section_level_1: string;
    section_level_2: string;
    section_level_2_value: string;
    output_format: number;
    request_response_key: number;
}

export interface IChartSectionElement {
    requestText: string,
    description: {unitTitle: string; unitDescription: string; request_response_key: number;}[];
    isLoading: boolean;
}

export interface IResultSectionElement {
    unitTitle: string;
    output_format: number;
    request_response_key: number;
    section_level_2_value: any[];
}

interface IWorkflowProcessPageState {
    requestText: string;
    chartSectionData: IChartSectionElement[],
    resultSectionData: IResultSectionElement[],
    isLoading: boolean;
}

const initialState: IWorkflowProcessPageState = {
    requestText: '',
    chartSectionData: [],
    resultSectionData: [],
    isLoading: false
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
        default:
            return state;
    }
}