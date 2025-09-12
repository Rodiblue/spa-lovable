import { ICsFunction } from "../../models";
import { IChartSectionElement } from "../reducers/workflowProcessPage.reducer";
import { workflowProcessPageCanstants } from "./constants.action";

export const workflowProcessPageActions = {
    updateRequestText,
    updateChartSectionData,
    updateResultSectionData,
    updateIsLoading,
    updateIsChartCreated,

    updateRunSettingsFunc,
    updateAgenticTeamFunc,
    updateAgenticOperatorFunc,

    updateThreadsList,
};

function updateRequestText (requestText: string) {
    return {type: workflowProcessPageCanstants.UPDATE_REQUEST_TEXT, requestText}
};

function updateChartSectionData (chartSectionData: IChartSectionElement[]) {
    return {type: workflowProcessPageCanstants.UPDATE_CHART_SECTION_DATA, chartSectionData}
};

function updateResultSectionData (resultSectionData: any[]) {
    return {type: workflowProcessPageCanstants.UPDATE_RESULT_SECTION_DATA, resultSectionData}
};

function updateIsLoading (isLoading: boolean) {
    return {type: workflowProcessPageCanstants.UPDATE_IS_LOADING, isLoading}
};

function updateIsChartCreated (isChartCreted: boolean) {
    return {type: workflowProcessPageCanstants.UPDATE_IS_CHART_CREATED, isChartCreted}
};

function updateRunSettingsFunc (runSettingsFunc: ICsFunction | undefined) {
    return {type: workflowProcessPageCanstants.UPDATE_RUN_SETTINGS_FUNC, runSettingsFunc}
};

function updateAgenticTeamFunc (agenticTeamFunc: ICsFunction | undefined) {
    return {type: workflowProcessPageCanstants.UPDATE_AGENTIC_TEAM_FUNC, agenticTeamFunc}
};

function updateAgenticOperatorFunc (agenticOperatorFunc: ICsFunction | undefined) {
    return {type: workflowProcessPageCanstants.UPDATE_AGENTIC_OPERATOR_FUNC, agenticOperatorFunc}
};

function updateThreadsList (threadsList: Map<string, string>) {
    return {type: workflowProcessPageCanstants.UPDATE_THREADS_LIST, threadsList}
};