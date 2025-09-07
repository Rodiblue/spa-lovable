import { EPageContentType } from "../reducers/mainLayout.reducer";
import { mainLayoutConstants } from "./constants.action";

export const mainLayoutActions = {
    updatePageContentType,
};

function updatePageContentType (pageContentType: EPageContentType)  {
    return {type: mainLayoutConstants.UPDATE_PAGE_CONTENT_TYPE, pageContentType}
};