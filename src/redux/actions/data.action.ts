import { dataConnectorConstants } from './constants.action';
// import { alertActions } from './alert.action';
// import { _t } from '../../localization';
import { dataService } from './../../services/data.service';
import { ConnectorData, ConnectorTypeCategory, ConnectorType, DataConnector, DataSource } from '../../models';
// import { ConnectorData, ConnectorTypeCategory, ConnectorType } from '../../models';

export const dataActions = {
    getConnectorTypeCategories,
    getConnectorTypes,
    getAllConnectorData
};

/**
 * get all ConnectorTypeCategories
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action func
 */
function getConnectorTypeCategories(showMessage: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getConnectorTypeCategoriesRequested());

        const response = await dataService.getConnectorTypeCategories();
        if (!response.success) {
            dispatch(getConnectorTypeCategoriesFailed(response.errors));
        } else {
            const connectorTypeCategories = response.data;


            dispatch(getConnectorTypeCategoriesSuccess(connectorTypeCategories));

            if (showMessage) {
                // dispatch(alertActions.show(  ...  , alertConstants.SUCCESS));
            }
        }
    };

    function getConnectorTypeCategoriesRequested() {
        return { type: dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_REQUEST };
    }
    function getConnectorTypeCategoriesFailed(errors: string | string[] | undefined) {
        return { type: dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_FAILURE, errors };
    }
    function getConnectorTypeCategoriesSuccess(connectorTypeCategories: any) {
        return { type: dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_SUCCESS, connectorTypeCategories };
    }
}

/**
 * get all ConnectorTypes
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action func
 */
function getConnectorTypes(showMessage: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getConnectorTypesRequested());

        const response = await dataService.getConnectorTypes();
        if (!response.success) {
            dispatch(getConnectorTypesFailed(response.errors));
        } else {
            const connectorTypes = response.data;


            dispatch(getConnectorTypesSuccess(connectorTypes));

            if (showMessage) {
                // dispatch(alertActions.show(  ...  , alertConstants.SUCCESS));
            }
        }
    };

    function getConnectorTypesRequested() {
        return { type: dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_REQUEST };
    }
    function getConnectorTypesFailed(errors: string | string[] | undefined) {
        return { type: dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_FAILURE, errors };
    }
    function getConnectorTypesSuccess(connectorTypes: any) {
        return { type: dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_SUCCESS, connectorTypes };
    }
}

/**
 * get all ConnectorData
 * @param {string} projectId Guid of the project
 * @param {boolean} showMessage Whether to show alert/message
 * @returns {Function} Async action func
 */
function getAllConnectorData(projectId: string, showMessage: boolean = false): Function {
    return async (dispatch: Function) => {
        dispatch(getAllConnectorDataRequested());

        const response = await dataService.getAllConnectorData(projectId);
        let allConnectorData: any = [];
        if (!response.success) {
            dispatch(getAllConnectorDataFailed(response.errors));
        } else {
            const json = response.data;

            for (let connectorObj of json) {
                let c = new ConnectorData(connectorObj.id, connectorObj.typeCategoryKey, connectorObj.isActive, connectorObj.sortId, connectorObj.connectorTypes);

                allConnectorData.push(c);
            }
        }

        let connectorTypeCategory: any = [];
        let connectorTypes: any = [];
        let dataConnectors: any = [];
        let dataSources: any = [];
        allConnectorData.forEach((e: any) => {
            let category = new ConnectorTypeCategory(e.id, e.TypeCategoryKey, e.IsActive, e.SortId);
            connectorTypeCategory.push(category);
            let conType = e.connectorTypes;
            conType.forEach((c: any) => {
                let type = new ConnectorType(c.id, c.typeNameKey, c.connectorTypeCategoryId, c.dataConnectors);
                connectorTypes.push(type);
                let connector = c.dataConnectors;
                connector.forEach((d: any) => {
                    let con = new DataConnector(d.id, d.connectorName, d.connectorTypeId, d.dataSources);
                    dataConnectors.push(con);
                });
            });
        }
        );
        dataConnectors.forEach((dc: DataConnector) => {
            dc.dataSources.forEach((ds: DataSource) => {
                let dataSource = new DataSource(ds.id, ds.dataSourceName, ds.columns);
                dataSources.push(dataSource);
            });
        });

        dispatch(getAllConnectorDataSuccess(allConnectorData, connectorTypeCategory, connectorTypes, dataConnectors, dataSources));

        if (showMessage) {
            // dispatch(alertActions.show(  ...  , alertConstants.SUCCESS));
        }
    };
};

function getAllConnectorDataRequested() {
    return { type: dataConnectorConstants.LOAD_ALL_CONNECTOR_DATA_REQUEST };
}
function getAllConnectorDataFailed(errors: string | string[] | undefined) {
    return { type: dataConnectorConstants.LOAD_ALL_CONNECTOR_DATA_FAILURE, errors };
}
function getAllConnectorDataSuccess(allConnectorData: any, connectorTypeCategories: any, connectorTypes: any, dataConnectors: any, dataSources: any) {
    return { type: dataConnectorConstants.LOAD_ALL_CONNECTOR_DATA_SUCCESS, allConnectorData, connectorTypeCategories, connectorTypes, dataConnectors, dataSources };
}

