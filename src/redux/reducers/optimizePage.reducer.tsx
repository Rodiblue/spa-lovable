import { optimizePageConstants } from './../actions/constants.action';

interface IOptimizePageState {
    is_cards_type: boolean;
    is_optimize_section_opened: boolean;
    is_patterns_section_opened: boolean;
    is_ai_patterns_section_opened: boolean;
};

const initialState: IOptimizePageState = {
    is_cards_type: true,
    is_optimize_section_opened: true,
    is_patterns_section_opened: true,
    is_ai_patterns_section_opened: true,
};

// Werte im State öndern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function optimizePage(state = initialState, action: any) {

    switch (action.type) {
        case optimizePageConstants.UPDATE_IS_CARD_TYPE:
            return {...state, is_cards_type: action.is_cards_type};
        case optimizePageConstants.UPDATE_IS_OPTIMIZE_SECTION_OPENED:
            return {...state, is_optimize_section_opened: action.is_optimize_section_opened};
        case optimizePageConstants.UPDATE_IS_PATTERNS_SECTION_OPENED:
            return {...state, is_patterns_section_opened: action.is_patterns_section_opened};
        case optimizePageConstants.UPDATE_IS_AI_PATTERNS_SECTION_OPENED:
            return {...state, is_ai_patterns_section_opened: action.is_ai_patterns_section_opened};
        default:
            return state;
    }
};