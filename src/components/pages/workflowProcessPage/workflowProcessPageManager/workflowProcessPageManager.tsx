import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { csFunctionActions, workflowProcessPageActions } from '../../../../redux/actions';
import { RootState } from '../../../../redux/reducers';
import { IChartSectionElement } from '../../../../redux/reducers/workflowProcessPage.reducer';
// import { workflowProcessPageTestData } from '../testData';
import { ICsFunction, ICsFunctionParameter, IWorkspace } from '../../../../models';
import { Dispatch } from '@reduxjs/toolkit';
import { csFunctionService, dataService } from '../../../../services';
import { FunctionAnswer } from '../../../../redux/reducers/csFunction.reducer';

interface IWorkplacePageProps { };

const WorkflowProcessPageManager: React.FC<IWorkplacePageProps> = () => {
    // REDUX
    const dispatch = useDispatch<Dispatch<any>>();
    const requestText: string = useSelector((state: RootState) => state.workflowProcessPage.requestText);
    const updateRequestTexts = (text: string) => {
        dispatch(workflowProcessPageActions.updateRequestText(text));
    };
    const selectedWorkspace: IWorkspace | undefined = useSelector((state: RootState) => state.appData.selectedWorkspace);
    const userId: string = useSelector((state: RootState) => state.authentication.user.id);
    const csWsFunctions: ICsFunction[] = useSelector((state: RootState) => state.csFunctions.csWsFunctions);
    const chartSectionData: IChartSectionElement[] = useSelector((state: RootState) => state.workflowProcessPage.chartSectionData);
    const updateChartSectionData = (data: IChartSectionElement[]) => {
        dispatch(workflowProcessPageActions.updateChartSectionData(data));
    };
    const updateResultSectionData = (data: any[]) => {
        dispatch(workflowProcessPageActions.updateResultSectionData(data));
    };
    const updateIsLoading = (isLoading: boolean) => {
        dispatch(workflowProcessPageActions.updateIsLoading(isLoading));
    };
    // const isChartCreated: boolean = useSelector((state: RootState) => state.workflowProcessPage.isChartCreted);
    const updateIsChartCreated = (isChartCreted: boolean) => {
        dispatch(workflowProcessPageActions.updateIsChartCreated(isChartCreted));
    };
    // const runSettingsFunc: ICsFunction | undefined = useSelector((state: RootState) => state.workflowProcessPage.runSettingsFunc);
    const updateRunSettingsFunc = (func: ICsFunction | undefined) => {
        dispatch(workflowProcessPageActions.updateRunSettingsFunc(func));
    };
    const agenticTeamFunc: ICsFunction | undefined = useSelector((state: RootState) => state.workflowProcessPage.agenticTeamFunc);
    const updateAgenticTeamFunc = (func: ICsFunction | undefined) => {
        dispatch(workflowProcessPageActions.updateAgenticTeamFunc(func));
    };
    const agenticOperatorFunc: ICsFunction | undefined = useSelector((state: RootState) => state.workflowProcessPage.agenticOperatorFunc);
    const updateAgenticOperatorFunc = (func: ICsFunction | undefined) => {
        dispatch(workflowProcessPageActions.updateAgenticOperatorFunc(func));
    };
    const threadsList: Map<string, string> = useSelector((state: RootState) => state.workflowProcessPage.threadsList);
    const updateThreadsList = (threadsList: Map<string, string>) => {
        dispatch(workflowProcessPageActions.updateThreadsList(threadsList));
    };
    // const updateFunctionDict = (userId: string, functionId: string, functionDict: ICsFunction, showMessage: boolean, refreshDependent: boolean) => {
    //     dispatch(csFunctionActions.updateFunctionDict(userId, functionId, functionDict, showMessage, refreshDependent));
    // };
    const callFunction = (functionId: string, functionCategory: number, userId: string, workspaceId: string, parameters: ICsFunctionParameter[], showMessage: boolean, refreshDependent: boolean) => {
        dispatch(csFunctionActions.callFunction(functionId, functionCategory, userId, workspaceId, parameters, showMessage, refreshDependent));
    }
    const lastFunctionCall: { functionId: string; answer: FunctionAnswer; } = useSelector((state: RootState) => state.csFunctions.lastFunctionCall);
    const updateCsFunctionScript = (userId: string, functionId: string, functionScript: string, showMessage: boolean, refreshDependent: boolean) => {
        const is_script_updated: any = dispatch(csFunctionActions.updateCsFunctionScript(userId, functionId, functionScript, showMessage, refreshDependent));
        return is_script_updated;
    };
    // STATE

    const isFormValid = (func: ICsFunction | undefined) => {
        let isValid = true;
        const parameters: ICsFunctionParameter[] = func?.csFunctionParameters ?? [];
        for (const param of parameters) {
            if (param.isRequired && !param.defaultValue) {
                isValid = isValid && false;
            }
        }
        return isValid;
    };

    const getResponseDescription = async () => {
        updateIsLoading(true);
        const lastRequestText: string = requestText;
        updateRequestTexts('');
        const newChartSectionData: IChartSectionElement[] = [];
        newChartSectionData.push({
            requestText: lastRequestText,
            requestData: []
        });
        updateChartSectionData(newChartSectionData);
        updateResultSectionData([]);
        // CALL AGENTIC TEAM FUNCTION
        if (isFormValid(agenticTeamFunc) && agenticTeamFunc) {
            agenticTeamFunc.csFunctionParameters.forEach((param: ICsFunctionParameter) => {
                if (param.parameterName === 'prompt') {
                    param.defaultValue = lastRequestText;
                }
            });
            const functionId: string = agenticTeamFunc.id;
            // updateFunctionDict(userId, functionId, agenticTeamFunc, true, false);
            console.log(functionId)
            console.log(agenticTeamFunc)
            const response = await csFunctionService.updateFunctionDict(functionId, agenticTeamFunc);
            console.log(response);
            console.log(agenticTeamFunc);
            if (response.success) {
                callFunction(functionId, agenticTeamFunc.csFunctionCategoryId, userId, selectedWorkspace!.id, agenticTeamFunc.csFunctionParameters, true, false);
            }
        }
        // NEXT STEP AWAITING FOR FUNCTION CALL RESULT
    };

    const levelTwoRequest = async () => {
        const newChartSectionData: IChartSectionElement[] = [...chartSectionData];
        const settingsAiMessagesTable: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'settings_ai_messages');
        console.log(settingsAiMessagesTable);
        let newRequestThreadId: string = '';
        let newRequestText: string = '';
        let newRequestScript: string = '';
        settingsAiMessagesTable.forEach((row: any) => {
            if (!threadsList.has(row.thread_id)) {
                newRequestThreadId = row.thread_id;
                newChartSectionData[0].requestData.push(row);
                if (row.message_count === 1) {
                    newRequestText = row.message_content;
                }
                if (row.output_format === 'script') {
                    newRequestScript = row.message_content;
                }
            }
        });
        console.log(newChartSectionData);
        updateChartSectionData(newChartSectionData);
        updateIsChartCreated(true);
        //
        if (newRequestThreadId !== '') {
            const newThreadsMap: Map<string, string> = new Map([...threadsList]);
            newThreadsMap.set(newRequestThreadId, newRequestText);
            updateThreadsList(newThreadsMap);
        }
        const scriptUpdateAnswer = await updateCsFunctionScript(userId, agenticOperatorFunc!.id, newRequestScript, false, false);
        console.log(scriptUpdateAnswer);
        if (agenticOperatorFunc && scriptUpdateAnswer) {
            callFunction(agenticOperatorFunc.id, agenticOperatorFunc.csFunctionCategoryId, userId, selectedWorkspace!.id, agenticOperatorFunc.csFunctionParameters, true, false);
        }
    };

    const getResultData = async () => {
        const resultTable: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'ai_func_table_name');
        console.log(resultTable);
        updateResultSectionData(resultTable);
        updateIsLoading(false);
    };

    const getDataForThreadsList = async () => {
        const settingsAiMessagesTable: any[] = await dataService.getTableDataForWorkspace(selectedWorkspace!.id, 'settings_ai_messages');
        console.log(settingsAiMessagesTable);
        const newThreadsMap: Map<string, string> = new Map();
        // const newThreadsList: {id: string; requestText: string;}[] = [];
        settingsAiMessagesTable.forEach((row: any) => {
            if (row.message_count === 1) {
                // newThreadsList.push({id: row.thread_id, requestText: row.message_text});
                // console.log(row.message_content.substring(1).slice(0, -1));
                newThreadsMap.set(row.thread_id, row.message_content);
            }
        });
        console.log(newThreadsMap);
        updateThreadsList(newThreadsMap);
    };

    React.useEffect(() => {
        if (requestText !== '') {
            getResponseDescription();
        }
    }, [requestText]);

    // React.useEffect(() => {
    //     console.log(runSettingsFunc, agenticTeamFunc, agenticOperatorFunc);
    // }, [runSettingsFunc, agenticTeamFunc, agenticOperatorFunc]);

    React.useEffect(() => {
        updateIsLoading(true);
        updateAgenticOperatorFunc(undefined);
        updateAgenticTeamFunc(undefined);
        updateRunSettingsFunc(undefined);
        csWsFunctions.forEach((func: ICsFunction) => {
            if (func.csFunctionCategoryId === 17) {
                updateAgenticOperatorFunc(func);
            }
            else if (func.csFunctionCategoryId === 16) {
                updateAgenticTeamFunc(func);
            }
            else if (func.csFunctionCategoryId === 11) {
                updateRunSettingsFunc(func);
                getDataForThreadsList();
            }
        });
    }, [csWsFunctions]);

    React.useEffect(() => {
        // Continue workflow if agentic team function executed
        console.log('FUNCTION CALL START');
        if (lastFunctionCall.answer === FunctionAnswer.EXECUTED && agenticTeamFunc && lastFunctionCall.functionId === agenticTeamFunc.id) {
            levelTwoRequest();
        }
        if (lastFunctionCall.answer === FunctionAnswer.EXECUTED && agenticOperatorFunc && lastFunctionCall.functionId === agenticOperatorFunc.id) {
            console.log('URA');
            getResultData();
        }
    }, [lastFunctionCall]);

    return (
        <></>
    );
};

export default WorkflowProcessPageManager;
