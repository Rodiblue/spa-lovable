import { fileManagerConstants } from './../actions/constants.action';
// import { IFile } from '../../models';

const initialState = {
    filesAPI: [],
    filesManager: [],
    errors: undefined
};

export function files(state = initialState, action: any) {
    switch (action.type) {
        // LOAD_FILES
        case fileManagerConstants.LOAD_FILES_REQUEST:
            return state;
        case fileManagerConstants.LOAD_FILES_SUCCESS:
            return { ...state, filesManager: action.filesManager, filesAPI: action.filesAPI };
        case fileManagerConstants.LOAD_FILES_FAILURE:
            return { errors: action.errors };
        // LOAD_FILEDATA
        case fileManagerConstants.LOAD_FILEDATA_REQUEST:
            return state;
        case fileManagerConstants.LOAD_FILEDATA_FAILURE:
            return state;
        case fileManagerConstants.LOAD_FILEDATA_SUCCESS:
            return state;
        // CHECK_FILE
        case fileManagerConstants.CHECK_FILE_REQUEST:
            return state;
        case fileManagerConstants.CHECK_FILE_FAILURE:
            return state;
        case fileManagerConstants.CHECK_FILE_SUCCESS:
            return state;

        default:
            return state;
    }
}