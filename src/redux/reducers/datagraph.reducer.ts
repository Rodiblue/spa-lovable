import { IDataGraphInstance } from '../../models';
import { dataGraphConstants } from './../actions/constants.action';

interface IDataGraphState {
    dataGraphInstances: IDataGraphInstance[] | undefined;
    dataGraphInstance: IDataGraphInstance | undefined;
    dataGraphFunctionRunSuccess: string;


}

const initialState: IDataGraphState = {
    dataGraphInstances: undefined,
    dataGraphInstance: undefined,
    dataGraphFunctionRunSuccess: 'data-graph-instance-status'
};

// Werte im State ändern sich und action wird ausgewertet
// reducer ändert den state abh. von der action
export function dataGraph(state = initialState, action: any) {

    switch (action.type) {

        case dataGraphConstants.LOAD_DATA_GRAPH_INSTANCES_REQUEST:
            return state;
        case dataGraphConstants.LOAD_DATA_GRAPH_INSTANCES_FAILURE:
            return { ...state, errors: action.errors };
        case dataGraphConstants.LOAD_DATA_GRAPH_INSTANCES_SUCCESS:
            return { ...state, dataGraphInstances: action.graphInstances };

        case dataGraphConstants.LOAD_DATA_GRAPH_INSTANCE_REQUEST:
            return state;
        case dataGraphConstants.LOAD_DATA_GRAPH_INSTANCE_FAILURE:
            return { ...state, errors: action.errors };
        case dataGraphConstants.LOAD_DATA_GRAPH_INSTANCE_SUCCESS:
            return { ...state, dataGraphInstance: action.graphInstance };
        case dataGraphConstants.SET_DATA_GRAPH_INSTANCE_UNDEFINED:
            return { ...state, dataGraphInstance: action.graphInstance };
        case dataGraphConstants.SET_DATA_GRAPH_INSTANCE:
            return { ...state, dataGraphInstance: action.graphInstance };


        case dataGraphConstants.CREATE_DATA_GRAPH_INSTANCE_REQUEST:
            return state;
        case dataGraphConstants.CREATE_DATA_GRAPH_INSTANCE_FAILURE:
            return { ...state, errors: action.errors };
        case dataGraphConstants.CREATE_DATA_GRAPH_INSTANCE_SUCCESS:
            return state;

        case dataGraphConstants.RUN_DATA_GRAPH_FUNCTION_SUCCESS:
            return { ...state, dataGraphFunctionRunSuccess: action.result };

        default:
            return state;
    }
}