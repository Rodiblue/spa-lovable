import { mappingConstants } from './../actions/constants.action';
import { IProject, IWorkspace, Mapping, IDataSource } from '../../models';
import { IEntity } from './../../models/modeller/entity';
import { IRelation } from './../../models/modeller/relation';



interface IMapperState {
    selectedEntity: IEntity | undefined;
    selectedRelation: IRelation | undefined;
    selectedProject: IProject | undefined;
    selectedWorkspace: IWorkspace | undefined;
    selectedDataSource: IDataSource | undefined;
    selectedDataConnector: IDataSource | undefined;
    currentMapping: Mapping | undefined;
    errors: string | string[] | undefined;
}


const initialState: IMapperState = {
    selectedEntity: undefined,
    selectedRelation: undefined,
    selectedProject: undefined,
    selectedWorkspace: undefined,
    selectedDataSource: undefined,
    selectedDataConnector: undefined,
    currentMapping: undefined,
    errors: undefined
};


// Werte im State öndern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function mapping(state = initialState, action: any) {

    switch (action.type) {
        // LOAD MAPPING FROM SERVER
        case mappingConstants.LOAD_MAPPING_REQUEST:
            return state;
        case mappingConstants.LOAD_MAPPING_SUCCESS:
            return { ...state, currentMapping: action.mapping };
        case mappingConstants.LOAD_MAPPING_FAILURE:
            return { ...state, errors: action.errors };

        // UPDATE MAPPING TO SERVER
        case mappingConstants.UPDATE_MAPPING_REQUEST:
        case mappingConstants.UPDATE_MAPPING_SUCCESS:
            return state;
        case mappingConstants.UPDATE_MAPPING_FAILURE:
            return { ...state, errors: action.errors };

        // SELECT ENTITY
        case mappingConstants.SELECT_ENTITY:
            return { ...state, selectedEntity: action.selectedEntity, selectedRelation: undefined };

        // SELECT ENTITY
        case mappingConstants.SELECT_RELATION:
            return { ...state, selectedRelation: action.selectedRelation, selectedEntity: undefined };

        // INITIALIZE MAPPING
        case mappingConstants.INITIALIZE_MAPPING:
            let newState = { ...state };
            newState.selectedEntity = undefined;
            newState.selectedRelation = undefined;
            newState.selectedDataSource = undefined;
            newState.selectedDataConnector = undefined;
            newState.errors = undefined;
            if (newState.currentMapping) {
                newState.currentMapping.entities = [];
                newState.currentMapping.relations = [];
                newState.currentMapping.workspaceId = action.workspaceId.id;
            }
            return { ...newState };

        // Set current mapping
        case mappingConstants.SET_CURRENT_MAPPING:
            return { ...state, currentMapping: action.mapping };
        // Set current mapping
        case mappingConstants.SET_ENTITYCOLUMNMAPPING:
            return { ...state, currentMapping: action.mapping };

        // Set setSelectedDataSource
        case mappingConstants.SET_SELECTED_DATASOURCE:
            let dataSourceUpdatedState = { ...state };
            return { ...dataSourceUpdatedState, selectedDataSource: action.selectedDataSource };
        // Set setSelectedDataConnector
        case mappingConstants.SET_SELECTED_DATACONNECTOR:
            let dataConnectorUpdatedState = { ...state };
            return { ...dataConnectorUpdatedState, selectedDataConnector: action.selectedDataConnector };

        // Set importMappingData
        case mappingConstants.IMPORT_MAPPING_DATA_REQUEST:
        case mappingConstants.IMPORT_MAPPING_DATA_SUCCESS:
            return state;
        case mappingConstants.IMPORT_MAPPING_DATA_FAILURE:
            return { ...state, errors: action.errors };

        default:
            return state;

    }
}