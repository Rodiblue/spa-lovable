import { dataConnectorConstants } from './../actions/constants.action';
import { IConnectorTypeCategory, IConnectorType, ConnectorData } from '../../models';

interface IConnectorState {
    connectorData: ConnectorData | undefined;
    connectorTypeCategories: IConnectorTypeCategory | undefined;
    connectorTypes: IConnectorType | undefined;
}

const initialState: IConnectorState = {
    connectorData: undefined,
    connectorTypeCategories: undefined,
    connectorTypes: undefined
};


// Werte im State öndern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function dataConnector(state = initialState, action: any) {

    switch (action.type) {
        case dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_REQUEST:
            return state;
        case dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_FAILURE:
            return { ...state, errors: action.errors };
        case dataConnectorConstants.LOAD_CONNECTOR_TYPE_CATEGORIES_SUCCESS:
            // return { ...state, connectorTypeCategories: action.connectorTypeCategories };
            return { ...state };
        case dataConnectorConstants.LOAD_CONNECTOR_TYPES_REQUEST:
            return state;
        case dataConnectorConstants.LOAD_CONNECTOR_TYPES_SUCCESS:
            return { ...state, connectorTypes: action.connectorTypes };
        case dataConnectorConstants.LOAD_CONNECTOR_TYPES_FAILURE:
            return { ...state, errors: action.errors };
        case dataConnectorConstants.LOAD_ALL_CONNECTOR_DATA_REQUEST:
            return state;
        case dataConnectorConstants.LOAD_ALL_CONNECTOR_DATA_FAILURE:
            return { ...state, errors: action.errors };
        case dataConnectorConstants.LOAD_ALL_CONNECTOR_DATA_SUCCESS:
            return { ...state, 
                allConnectorData: action.allConnectorData, 
                connectorTypeCategories: action.connectorTypeCategories, 
                connectorTypes: action.connectorTypes, 
                dataConnectors: action.dataConnectors, 
                dataSources: action.dataSources };
        default:
            return state;
    }
}