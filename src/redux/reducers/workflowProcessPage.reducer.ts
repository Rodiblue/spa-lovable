import { workflowProcessPageCanstants } from "../actions";

interface IWorkflowProcessPageState {
    testValue: {value: string};
}

const initialState: IWorkflowProcessPageState = {
    testValue: {value: ''},
}

export function workflowProcessPage (state = initialState, action: any) {
    switch (action.type) {
        case workflowProcessPageCanstants.UPDATE_TEST_VALUE:
            return {...state, testValue: action.testValue};
        default:
            return state;
    }
}