import { csFunctionConstants } from './../actions/constants.action';
// import { alertConstants } from '../actions';
import { ICsFunction } from '../../models';
import { ISocketMessage } from '../../signalr';

export enum FunctionAnswer {
    ERROR='EVENT_FUNCTION_ERROR',
    EXECUTED='EVENT_FUNCTION_FINISHED',
}

interface IFunctionState {
    csFunctions: any[];
    csWsFunctions: any[];
    csFunctionCategories: any[];
    selectedCsFunction: ICsFunction | undefined;
    selectedGraphFunction: {value: ICsFunction | undefined};
    selectedOptimizeCsFunction: ICsFunction | undefined;
    selectedImpactCsFunction: ICsFunction | undefined;
    selectedAIAssistentFunction: ICsFunction | undefined;
    errors: string | string[] | undefined;

    csFuncUpdate: {updated: boolean};
    aiCsFuncUpdate: {start: boolean; funcCallUpdate: boolean; error: boolean;};

    lastFunctionCall: {functionId: string; answer: FunctionAnswer;};

    impact_function_loading: boolean;

    new_pattern_function: ICsFunction | undefined;
    last_function_call_message: ISocketMessage | undefined;
    new_pattern_function_data: {id: string | undefined};
}

const initialState: IFunctionState = {
    csFunctions: [],
    csWsFunctions: [],
    csFunctionCategories: [],
    selectedCsFunction: undefined,
    selectedGraphFunction: {value: undefined},
    selectedOptimizeCsFunction: undefined,
    selectedImpactCsFunction: undefined,
    selectedAIAssistentFunction: undefined,
    errors: undefined,

    csFuncUpdate: {updated: false},
    aiCsFuncUpdate: {start: false, funcCallUpdate: false, error: false,},
    lastFunctionCall: {functionId: '', answer: FunctionAnswer.ERROR},

    impact_function_loading: false,

    new_pattern_function: undefined,
    last_function_call_message: undefined,
    new_pattern_function_data: {id: undefined},
};

// Werte im State ändern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function csFunctions(state: any = initialState, action: any) {

    switch (action.type) {
        
        case csFunctionConstants.UPDATE_CS_FUNC_UPDATE:
            return { ...state, csFuncUpdate: action.csFuncUpdate}
        // LOAD all
        case csFunctionConstants.LOAD_CSFUNCTION_REQUEST:
            return state;
        case csFunctionConstants.LOAD_CSFUNCTION_SUCCESS:
            return { ...state, csFunctions: action.csFunctions };
        case csFunctionConstants.LOAD_CSWSFUNCTION_SUCCESS:
            return { ...state, csWsFunctions: action.csWsFunctions };
        case csFunctionConstants.LOAD_CSFUNCTION_FAILURE:
            return { ...state, errors: action.errors };
        // LOAD functionCategories
        case csFunctionConstants.LOAD_CSFUNCTIONCATEGORIES_REQUEST:
            return state;
        case csFunctionConstants.LOAD_CSFUNCTIONCATEGORIES_FAILURE:
            return { ...state, errors: action.errors };
        case csFunctionConstants.LOAD_CSFUNCTIONCATEGORIES_SUCCESS:
            return { ...state, csFunctionCategories: action.csFunctionCategories };
        // CREATE
        case csFunctionConstants.CREATE_CSFUNCTION_REQUEST:
            return state;
        case csFunctionConstants.UPDATE_CSFUNCTION_REQUEST:
            return state;
        case csFunctionConstants.CREATE_CSFUNCTION_SUCCESS:
        case csFunctionConstants.UPDATE_CSFUNCTION_SUCCESS:
            return state;
        case csFunctionConstants.CREATE_CSFUNCTION_FAILURE:
            return state;
        case csFunctionConstants.UPDATE_CSFUNCTION_FAILURE:
            return { ...state, errors: action.errors };
        // UPDATE
        case csFunctionConstants.UPDATE_CSFUNCTIONDICT_REQUEST:
            return state;
        case csFunctionConstants.UPDATE_CSFUNCTIONDICT_SUCCESS:
            return state;
        case csFunctionConstants.UPDATE_CSFUNCTIONDICT_FAILURE:
            return { ...state, errors: action.errors };
        // SELECT
        case csFunctionConstants.SELECT_CSFUNCTION:
            return { ...state, selectedCsFunction: action.csFunction };
        case csFunctionConstants.SELECT_OPTIMIZE_CSFUNCTION:
            return { ...state, selectedOptimizeCsFunction: action.csFunction };
        case csFunctionConstants.SELECT_IMPACT_CSFUNCTION:
            return { ...state, selectedImpactCsFunction: action.csFunction };
        // DELETE
        case csFunctionConstants.DELETE_CSFUNCTION_REQUEST:
            return state;
        case csFunctionConstants.DELETE_CSFUNCTION_SUCCESS:
            let newState = { ...state };
            // deleted function = selected function -> remove selected function
            if (state.selectedCsFunction && state.selectedCsFunction.id === action.id) {
                newState.selectedCsFunction = undefined;
            }
            // deleted function = selected optimize function -> remove selected optimize function
            if (state.selectedOptimizeCsFunction && state.selectedOptimizeCsFunction.id === action.id) {
                newState.selectedOptimizeCsFunction = undefined;
            }
            // delete from functions array
            let csWsFunctions = [...newState.csWsFunctions];
            const index = csWsFunctions.findIndex(csFunction => csFunction.id === action.id);
            if (index >= 0) {
                csWsFunctions.splice(index, 1);
            }
            newState.csWsFunctions = csWsFunctions;
            return newState;
        case csFunctionConstants.SELECT_AIASSISTENT_CSFUNCTION:
            return { ...state, selectedAIAssistentFunction: action.selectedAIAssistentFunction };
        case csFunctionConstants.DELETE_CSFUNCTION_FAILURE:
            return { ...state, errors: action.errors };
        case csFunctionConstants.UPDATE_CSFUNCTION_PARAMETER:
            let selectedFunc: ICsFunction | undefined = { ...state.selectedCsFunction };
            if (selectedFunc) {
                const i = selectedFunc.csFunctionParameters.findIndex(param => param.id === action.id);
                console.log(action.value);
                selectedFunc.csFunctionParameters[i].defaultValue = action.value;
            }
            return { ...state, selectedCsFunction: selectedFunc };
        case csFunctionConstants.UPDATE_AIASSISTENT_CSFUNCTION_PARAMETER:
            let aiAssistentFunc: ICsFunction | undefined = { ...state.selectedAIAssistentFunction };
            if (aiAssistentFunc) {
                console.log(aiAssistentFunc);
                console.log(action.id)
                const i = aiAssistentFunc.csFunctionParameters.findIndex(param => param.id === action.id);
                console.log(action.value);
                aiAssistentFunc.csFunctionParameters[i].defaultValue = action.value;
            }
            return { ...state, selectedAIAssistentFunction: aiAssistentFunc };
        case csFunctionConstants.AI_CS_FUNC_UPDATE_START:
            const newAiCsFuncUpdate: {start: boolean; funcCallUpdate: boolean; error: boolean;} = { ...state.aiCsFuncUpdate };
            newAiCsFuncUpdate.start = true;
            return {...state, aiCsFuncUpdate: newAiCsFuncUpdate};
        case csFunctionConstants.AI_CS_FUNC_UPDATE_STEP:
            const stepAiCsFuncUpdate: {start: boolean; funcCallUpdate: boolean; error: boolean;} = { ...state.aiCsFuncUpdate };
            if (stepAiCsFuncUpdate.start) {
                stepAiCsFuncUpdate.funcCallUpdate = true;
            }
            return {...state, aiCsFuncUpdate: stepAiCsFuncUpdate};
        case csFunctionConstants.AI_CS_FUNC_UPDATE_END:
            const endAiCsFuncUpdate: {start: boolean; funcCallUpdate: boolean; error: boolean;} = { start: false, funcCallUpdate: false, error: false,};
            return {...state, aiCsFuncUpdate: endAiCsFuncUpdate};
        case csFunctionConstants.AI_CS_FUNC_UPDATE_ERROR:
            const errorAiCsFuncUpdate: {start: boolean; funcCallUpdate: boolean; error: boolean;} = { ...state.aiCsFuncUpdate };
            errorAiCsFuncUpdate.error = true;
            return {...state, aiCsFuncUpdate: errorAiCsFuncUpdate};


        case csFunctionConstants.UPDATE_LAST_FUNCTION_CALL:
            let new_impact_function_loading: boolean = state.impact_function_loading;
            console.debug(state.selectedImpactCsFunction);
            if (state.selectedImpactCsFunction !== undefined && state.selectedImpactCsFunction.id === action.lastFunctionCall.functionId) {
                console.debug('<<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>>>>>>>>>');
                console.debug(state.selectedImpactCsFunction.id);
                console.debug(state.lastFunctionCall.functionId);
                new_impact_function_loading = false;
            }
            console.debug('>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>><<<<<<<<<<<<<<<<<<<<<<<<<<<<');
            return {...state, lastFunctionCall: action.lastFunctionCall, impact_function_loading: new_impact_function_loading};

        case csFunctionConstants.UPDATE_SELECTED_GRAPH_FUNCTION:
            return {...state, selectedGraphFunction: action.selectedGraphFunction}
        case csFunctionConstants.UPDATE_LAST_FUNCTION_CALL_MESSAGE:
            return {...state, last_function_call_message: action.last_function_call_message}
        case csFunctionConstants.UPDATE_IMPACT_FUNCTION_LOADING:
            return {...state, impact_function_loading: action.impact_function_loading}
        case csFunctionConstants.CLEAR_ALL_DATA:
            return {
                csFunctions: Object.values({...state.csFunctions}),
                csWsFunctions: [],
                csFunctionCategories: Object.values({...state.csFunctionCategories}),
                selectedCsFunction: undefined,
                selectedGraphFunction: {value: undefined},
                selectedOptimizeCsFunction: undefined,
                selectedImpactCsFunction: undefined,
                selectedAIAssistentFunction: undefined,
                errors: undefined,
            
                csFuncUpdate: {updated: false},
                aiCsFuncUpdate: {start: false, funcCallUpdate: false, error: false,},
                lastFunctionCall: {functionId: '', answer: FunctionAnswer.ERROR},
            
                impact_function_loading: false,
            };

        default:
            return state;

    }
}