import { metaModelConstants } from './../actions/constants.action';
import { IModel } from '../../models';

interface IMetaModelState {
    publicMetaModels: IModel[];
    privateMetaModels: IModel[];
    selectedMetaModel: IModel | undefined;
    errors: string | string[] | undefined;
}

const initialState: IMetaModelState = {
    publicMetaModels: [],
    privateMetaModels: [],
    selectedMetaModel: undefined,
    errors: undefined
};

// Werte im State öndern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function metaModels(state = initialState, action: any) {
    switch (action.type) {
        // LOAD METAMODELS
        case metaModelConstants.LOAD_METAMODELS_REQUEST:
            return state;
        case metaModelConstants.LOAD_METAMODELS_SUCCESS:
            return { ...state, publicMetaModels: action.models };
        case metaModelConstants.LOAD_METAMODELS_FAILURE:
            return { ...state, errors: action.errors };
        // LOAD PRIVATE METAMODELS
        case metaModelConstants.LOAD_PRIVATE_METAMODELS_REQUEST:
            return state;
        case metaModelConstants.LOAD_PRIVATE_METAMODELS_SUCCESS:
            return { ...state, privateMetaModels: action.models };
        case metaModelConstants.LOAD_PRIVATE_METAMODELS_FAILURE:
            return { ...state, errors: action.errors };
        // CREATE NEW PRIVATE METAMODEL
        case metaModelConstants.CREATE_METAMODEL_REQUEST:
            return state;
        case metaModelConstants.CREATE_METAMODEL_SUCCESS:
            return state;
        case metaModelConstants.CREATE_METAMODEL_FAILURE:
            return { ...state, errors: action.errors };
        // SELECT METAMODEL
        case metaModelConstants.SELECT_METAMODEL:
            return { ...state, selectedMetaModel: action.model };
        // DELETE METAMODEL
        case metaModelConstants.DELETE_METAMODEL_REQUEST:
            return state;
        case metaModelConstants.DELETE_METAMODEL_SUCCESS:
            let newState = { ...state };
            // deleted model = selected model -> remove selected model
            if (
                state.selectedMetaModel &&
                state.selectedMetaModel.id === action.id
            ) {
                newState.selectedMetaModel = undefined;
            }
            // delete from metaModels array
            let metaModels = [...newState.publicMetaModels];
            const index = metaModels.findIndex(
                (model) => model.id === action.id
            );
            if (index >= 0) {
                metaModels.splice(index, 1);
            }
            newState.publicMetaModels = metaModels;
            return newState;
        case metaModelConstants.DELETE_METAMODEL_FAILURE:
            return { ...state, errors: action.errors };
        default:
            return state;
    }
}
