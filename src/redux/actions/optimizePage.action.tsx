import { optimizePageConstants } from './constants.action';

export const optimizePageActions = {
    updateIsCardsType,
    updateIsOptimizeSectionOpened,
    updateIsPatternsSectionOpened,
    updateIsAiPatternsSectionOpened,
};

function updateIsCardsType(is_cards_type: boolean): any {
    return (dispatch: Function) => {
        dispatch({ type: optimizePageConstants.UPDATE_IS_CARD_TYPE, is_cards_type });
    };
};

function updateIsOptimizeSectionOpened(is_optimize_section_opened: boolean): any {
    return (dispatch: Function) => {
        dispatch({ type: optimizePageConstants.UPDATE_IS_OPTIMIZE_SECTION_OPENED, is_optimize_section_opened });
    };
};

function updateIsPatternsSectionOpened(is_patterns_section_opened: boolean): any {
    return (dispatch: Function) => {
        dispatch({ type: optimizePageConstants.UPDATE_IS_PATTERNS_SECTION_OPENED, is_patterns_section_opened });
    };
};

function updateIsAiPatternsSectionOpened(is_ai_patterns_section_opened: boolean): any {
    return (dispatch: Function) => {
        dispatch({ type: optimizePageConstants.UPDATE_IS_AI_PATTERNS_SECTION_OPENED, is_ai_patterns_section_opened });
    };
};