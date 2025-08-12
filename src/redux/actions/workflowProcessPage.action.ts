import { workflowProcessPageCanstants } from "./constants.action";

export const workflowProcessPageActions = {
    updateTestValue,
    updateRequestText,
};

function updateTestValue (testValue: {value: string})  {
    return {type: workflowProcessPageCanstants.UPDATE_TEST_VALUE, testValue}
};

function updateRequestText (requestText: string) {
    return {type: workflowProcessPageCanstants.UPDATE_REQUEST_TEXT, requestText}
};