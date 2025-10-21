import { mainLayoutConstants } from "../actions";

export enum EPageContentType {
    WORKPLACE_PAGE,
    STEERING_COCKPIT_PAGE,
    PRODUCT_OVERVIEW_PAGE,
    DECISION_WORKSPACE_PAGE,
    WORKFLOW_PROCESS_PAGE,
    EMPTY_SPACE
}
interface IMainLayoutState {
    pageContentType: EPageContentType;
}

const initialState: IMainLayoutState = {
    pageContentType: EPageContentType.EMPTY_SPACE
}

export function mainLayout (state = initialState, action: any) {
    switch (action.type) {
        case mainLayoutConstants.UPDATE_PAGE_CONTENT_TYPE:
            return {...state, pageContentType: action.pageContentType};
        default:
            return state;
    }
}