import { userDatabaseConstants } from './../actions/constants.action';
import { UserDatabase } from '../../models';

interface IUserDatabaseState {
    db: UserDatabase | undefined;
    errors: string | string[] | undefined;
}


const initialState: IUserDatabaseState = {
    db: undefined,
    errors: undefined
};

// Werte im State öndern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function userdatabase(state = initialState, action: any) {

    switch (action.type) {
        // LOAD
        case userDatabaseConstants.LOAD_USERDB_FOR_WORKSPACE_REQUEST:
            return state;
        case userDatabaseConstants.LOAD_USERDB_FOR_WORKSPACE_SUCCESS:
            return { ...state, db: action.userdatabase };
        case userDatabaseConstants.LOAD_USERDB_FOR_WORKSPACE_FAILURE:
            return { ...state, errors: action.errors };
        default:
            return state;
    }
}
