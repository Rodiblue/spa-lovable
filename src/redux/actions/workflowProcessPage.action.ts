import { workflowProcessPageCanstants } from "./constants.action";

export const workflowProcessPageActions = {
    updateTestValue,
};

function updateTestValue (testValue: {value: string})  {
    return {type: workflowProcessPageCanstants.UPDATE_TEST_VALUE, testValue}
};