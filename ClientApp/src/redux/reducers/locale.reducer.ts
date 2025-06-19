import { localeConstants } from '../actions/constants.action';


const initialState = {
    locale: 'en'
};


export function localeReducer(state = initialState, action: any) {
    switch (action.type) {
        case localeConstants.SET_LOCALE:
            return {
                locale: action.locale
            };
        default:
            return state;
    }
}


