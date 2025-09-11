import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { csFunctionActions, workflowProcessPageActions } from '../../../../redux/actions';
import { RootState } from '../../../../redux/reducers';
import { IChartSectionElement, IElementType } from '../../../../redux/reducers/workflowProcessPage.reducer';
// import { workflowProcessPageTestData } from '../testData';
import { ICsFunction, ICsFunctionParameter, IWorkspace } from '../../../../models';
import { Dispatch } from '@reduxjs/toolkit';
import { csFunctionService } from '../../../../services';
import { FunctionAnswer } from '../../../../redux/reducers/csFunction.reducer';

interface IWorkplacePageProps {};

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
    const updateResultSectionData = (data: IElementType[]) => {
        dispatch(workflowProcessPageActions.updateResultSectionData(data));
    };
    const updateIsLoading = (isLoading: boolean) => {
        dispatch(workflowProcessPageActions.updateIsLoading(isLoading));
    };
    const isChartCreated: boolean = useSelector((state: RootState) => state.workflowProcessPage.isChartCreted);
    const updateIsChartCreated = (isChartCreted: boolean) => {
        dispatch(workflowProcessPageActions.updateIsChartCreated(isChartCreted));
    };
    const runSettingsFunc: ICsFunction | undefined = useSelector((state: RootState) => state.workflowProcessPage.runSettingsFunc);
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
    // const updateFunctionDict = (userId: string, functionId: string, functionDict: ICsFunction, showMessage: boolean, refreshDependent: boolean) => {
    //     dispatch(csFunctionActions.updateFunctionDict(userId, functionId, functionDict, showMessage, refreshDependent));
    // };
    const callFunction = (functionId: string, functionCategory: number, userId: string, workspaceId: string, parameters: ICsFunctionParameter[], showMessage: boolean, refreshDependent: boolean) => {
        dispatch(csFunctionActions.callFunction(functionId, functionCategory, userId, workspaceId, parameters, showMessage, refreshDependent));
    }
    const lastFunctionCall: {functionId: string; answer: FunctionAnswer;} = useSelector((state: RootState) => state.csFunctions.lastFunctionCall);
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
        if (isFormValid(agenticTeamFunc) && agenticTeamFunc) {
            agenticTeamFunc.csFunctionParameters.forEach((param: ICsFunctionParameter) => {
                if (param.parameterName === 'prompt') {
                    param.defaultValue = requestText;
                    updateRequestTexts('');
                }
            });
            const functionId: string = agenticTeamFunc.id;
            // updateFunctionDict(userId, functionId, agenticTeamFunc, true, false);
            const response = await csFunctionService.updateFunctionDict(functionId, agenticTeamFunc);
            console.log(response);
            console.log(agenticTeamFunc);
            if (response.success) {
                callFunction(functionId, agenticTeamFunc.csFunctionCategoryId, userId, selectedWorkspace!.id, agenticTeamFunc.csFunctionParameters, true, false);
            }
        }
        // NEXT STEP AWAITING FOR FUNCTION CALL RESULT

        // const newChartSectionData: IChartSectionElement[] = [...chartSectionData];
        // newChartSectionData.push({
        //     requestText: requestText,
        //     requestData: []
        // });
        // updateChartSectionData(newChartSectionData);
        // updateResultSectionData([]);
        // let timeOfChartCreation: number = 0;
        // if (!isChartCreated) {
        //     timeOfChartCreation = 5000;
        // };
        // setTimeout(() => {
        //     if (!isChartCreated) {
        //         updateIsChartCreated(true);
        //     };
        //     setTimeout(() => {
        //         const testData: IElementType[] = workflowProcessPageTestData;
        //         const newChartSectionDataLevelTwo: IChartSectionElement[] = [...newChartSectionData];
        //         const newResultSectionData: IElementType[] = [];
        //         testData.forEach((value: IElementType) => {
        //             if (value.workflow_section === 'request') {
        //                 newChartSectionDataLevelTwo[newChartSectionDataLevelTwo.length - 1].requestData.push(value);
        //             }
        //             else if (value.workflow_section === 'response') {
        //                 newResultSectionData.push(value);
        //             }
        //         });
        //         updateChartSectionData(newChartSectionDataLevelTwo);
        //         updateResultSectionData(newResultSectionData);
        //         updateIsLoading(false);
        //     }, 5000);
        // }, timeOfChartCreation);
        updateIsLoading(false);
    };

    const levelTwoRequest = () => {
        const newChartSectionData: IChartSectionElement[] = [...chartSectionData];
        newChartSectionData.push({
            requestText: requestText,
            requestData: []
        });
        updateChartSectionData(newChartSectionData);
        updateResultSectionData([]);
    };

    React.useEffect(() => {
        if (requestText !== '') {
            getResponseDescription();
        }
    }, [requestText]);

    React.useEffect(() => {
        console.log(runSettingsFunc, agenticTeamFunc, agenticOperatorFunc);
    }, [runSettingsFunc, agenticTeamFunc, agenticOperatorFunc]);

    React.useEffect(() => {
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
            }
        });
    }, [csWsFunctions]);

    React.useEffect(() => {
        // Continue workflow if agentic team function executed
        if (lastFunctionCall.answer === FunctionAnswer.EXECUTED && agenticTeamFunc && lastFunctionCall.functionId === agenticTeamFunc.id) {
            levelTwoRequest();
        }
    }, [lastFunctionCall]);

    return (
        <></>
    );
};

export default WorkflowProcessPageManager;
