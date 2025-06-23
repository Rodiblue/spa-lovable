import { extendUserApi } from './api.user';
import { extendProjectApi } from './api.project';
import { extendWorkspaceApi } from './api.workspace';
import { extendSolutionApi } from './api.solution';
import { extendModelApi } from './api.model';
import { extendMetaModelApi } from './api.metaModel';
import { extendDashboardApi } from './api.dashboards';
import { extendFileManagerApi } from './api.file';
import { extendFunctionApi } from './api.function';
import { extendCsTaskApi } from './api.csTask';
import { extendDataApi } from './api.data';
import { extendDataGraphApi } from './api.datagraph';
import { extendDecisionPoolApi } from './api.decisionPool';


const extendApi = (api: any) => {

    // USERS
    api = extendUserApi(api);

    // PROJECTS
    api = extendProjectApi(api);

    // WORKSPACES
    api = extendWorkspaceApi(api);

    // SOLUTIONS
    api = extendSolutionApi(api);

    // MODEL
    api = extendModelApi(api);

    // METAMODEL
    api = extendMetaModelApi(api);

    // DASHBOARD
    api = extendDashboardApi(api);

    // FILE-MANAGER
    api = extendFileManagerApi(api);

    // FUNCTION
    api = extendFunctionApi(api);

    // TASK
    api = extendCsTaskApi(api);

    // DATA
    api = extendDataApi(api);

    // DATA-GRAPH
    api = extendDataGraphApi(api);

    // DECISIONPOOL
    api = extendDecisionPoolApi(api);

    return api;
};

export { extendApi };
