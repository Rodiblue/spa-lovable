import { mappingConstants, alertConstants } from './constants.action';
import { alertActions } from './alert.action';
import { IMapping, Mapping, DataConnector, IDataSource } from '../../models';
import { _t } from '../../localization';
import { dataService } from './../../services/data.service';
// import { IMappingEntity } from './../../models/mapping';
import { IEntity } from './../../models/modeller/entity';
import { IRelation } from './../../models/modeller/relation';

export const mappingActions = {
    updateWorkspaceMapping,
    getWorkspaceMapping,
    importMappingData,
    importMappingDataFailed,
    importMappingDataSuccess,
    selectMappingEntity,
    selectMappingRelation,
    setCurrentMapping,
    initializeMapping,
    setSelectedDataSource,
    setSelectedDataConnector,
    setEntityColumnMapping
};

/**
 * Send mapping to server
 * @param {string} workspaceId GUID of worksapce
 * @param {IMapping} mapping GUID of worksapce
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action func
 */
function updateWorkspaceMapping(workspaceId: string, mapping: IMapping, showMessage: boolean = true): Function {
    return async (dispatch: Function) => {
        dispatch(updateWorkspaceMappingRequested(workspaceId));

        const response = await dataService.updateWorkspaceMapping(workspaceId, mapping);
        if (!response.success) {
            dispatch(updateWorkspaceMappingFailed(response.errors));
            dispatch(alertActions.error(response.getErrorString()));
        } else {
            const json = response.data;

            dispatch(updateWorkspaceMappingSuccess());

            if (showMessage && json.changeCount > 0) {
                dispatch(alertActions.show(_t('updated', _t('mapping')), alertConstants.SUCCESS));
            }
        }
    };

    function updateWorkspaceMappingRequested(workspaceId: string) {
        return { type: mappingConstants.UPDATE_MAPPING_REQUEST, workspaceId };
    }
    function updateWorkspaceMappingFailed(errors: string | string[] | undefined) {
        return { type: mappingConstants.UPDATE_MAPPING_FAILURE, errors };
    }
    function updateWorkspaceMappingSuccess() {
        return { type: mappingConstants.UPDATE_MAPPING_SUCCESS };
    }
}

/**
 * get mapping from server
 * @param {string} workspaceId GUID of worksapce
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action func
 */
function getWorkspaceMapping(workspaceId: string, showMessage: boolean = true): Function {
    return async (dispatch: Function) => {
        dispatch(getWorkspaceMappingRequested(workspaceId));

        const response = await dataService.getWorkspaceMapping(workspaceId);

        if (!response.success) {

            dispatch(getWorkspaceMappingFailed(response.errors));
        } else {
            const mapping = response.data;

            let mappingObj = new Mapping(workspaceId);
            if (mapping && mapping.workspaceId && mapping.entities && mapping.relations) {
                mappingObj = new Mapping(mapping.workspaceId, mapping.entities, mapping.relations);
            }

            dispatch(getWorkspaceMappingSuccess(mappingObj));

            if (showMessage) {
                dispatch(alertActions.show(_t('loaded', _t('mapping')), alertConstants.SUCCESS));
            }
        }
    };

    function getWorkspaceMappingRequested(userId: string) {
        return { type: mappingConstants.LOAD_MAPPING_REQUEST, userId };
    }
    function getWorkspaceMappingFailed(errors: string | string[] | undefined) {
        return { type: mappingConstants.LOAD_MAPPING_FAILURE, errors };
    }
    function getWorkspaceMappingSuccess(mapping: IMapping) {
        return { type: mappingConstants.LOAD_MAPPING_SUCCESS, mapping };
    }
}

/**
 * Import the mapped Data into DB
 * @param {string} workspaceId GUID of worksapce
 * @returns {Function} Async action func
 */
function importMappingData(workspaceId: string): Function {
    return async (dispatch: Function) => {

        dispatch(importMappingDataRequested(workspaceId));
        await dataService.importMappingData(workspaceId);

    };

    function importMappingDataRequested(workspaceId: string) {
        return { type: mappingConstants.IMPORT_MAPPING_DATA_REQUEST, workspaceId: workspaceId };
    }

}

function importMappingDataFailed(workspaceId: string, errors: string | string[] | undefined) {
    return { type: mappingConstants.IMPORT_MAPPING_DATA_FAILURE, workspaceId, errors };
}
function importMappingDataSuccess(workspaceId: string) {
    return { type: mappingConstants.IMPORT_MAPPING_DATA_SUCCESS, workspaceId };
}

/**
 * select mapping entity
 * @param {IEntity} selectedEntity mappingEntity object
 * @returns {object} Action object
 */
function selectMappingEntity(selectedEntity: IEntity): any {

    return { type: mappingConstants.SELECT_ENTITY, selectedEntity };
}

/**
 * select mapping entity
 * @param {IRelation} selectedRelation mappingEntity object
 * @returns {object} Action object
 */
function selectMappingRelation(selectedRelation: IRelation): any {
    return { type: mappingConstants.SELECT_RELATION, selectedRelation };
}

/**
 * Set mapping to be edited
 * @param {IMapping} mapping - The mapping to be edited
 * @returns {any} action
 */
function setCurrentMapping(mapping: Mapping): any {
    return { type: mappingConstants.SET_CURRENT_MAPPING, mapping };
}

/**
 * Reset the mappings and selectedEntity
 * @param {string} workspaceId - The mapping to be edited
 * @returns {any} action
 */
function initializeMapping(workspaceId: string): any {
    return { type: mappingConstants.INITIALIZE_MAPPING, workspaceId };
}

/**
 * Set selected dataSource in redux store
 * @returns {any} action
 * @param {DataSource} selectedDataSource dataSource
 */
function setSelectedDataSource(selectedDataSource: IDataSource): any {
    return { type: mappingConstants.SET_SELECTED_DATASOURCE, selectedDataSource };
}

/**
 * Set selected dataSource in redux store
 * @param {DataConnector} selectedDataConnector selected Connector
 * @returns {any} action
 */
function setSelectedDataConnector(selectedDataConnector: DataConnector): any {
    return { type: mappingConstants.SET_SELECTED_DATACONNECTOR, selectedDataConnector };
}

/**
 * Set selected dataSource in redux store
 * @returns {any} action
 * @param {any} mapping Mapping Obj
 */
function setEntityColumnMapping(mapping: Mapping): any {

    return { type: mappingConstants.SET_ENTITYCOLUMNMAPPING, mapping };
}