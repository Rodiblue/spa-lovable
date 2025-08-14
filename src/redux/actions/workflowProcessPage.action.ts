import { IChartSectionElement, IResultSectionElement } from "../reducers/workflowProcessPage.reducer";
import { workflowProcessPageCanstants } from "./constants.action";

export const workflowProcessPageActions = {
    updateRequestText,
    updateChartSectionData,
    updateResultSectionData,
    updateIsLoading
};

function updateRequestText (requestText: string) {
    return {type: workflowProcessPageCanstants.UPDATE_REQUEST_TEXT, requestText}
};

function updateChartSectionData (chartSectionData: IChartSectionElement[]) {
    return {type: workflowProcessPageCanstants.UPDATE_CHART_SECTION_DATA, chartSectionData}
};

function updateResultSectionData (resultSectionData: IResultSectionElement[]) {
    return {type: workflowProcessPageCanstants.UPDATE_RESULT_SECTION_DATA, resultSectionData}
};

function updateIsLoading (isLoading: boolean) {
    return {type: workflowProcessPageCanstants.UPDATE_IS_LOADING, isLoading}
};