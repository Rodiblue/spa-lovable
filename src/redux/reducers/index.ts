import { combineReducers } from 'redux';
import { authentication } from './user.reducer';
import { dashboards } from './dashboard.reducer';
import { alert } from './alert.reducer';
import { projects } from './project.reducer';
import { localeReducer as locale } from './locale.reducer';
import { files } from './fileManager.reducer';
import { metaModels } from './metaModel.reducer';
import { csFunctions } from './csFunction.reducer';
import { mapping } from './mapping.reducer';
import { userdatabase } from './userdatabase.reducer';
import { dataConnector } from './data.reducer';
import { dataGraph } from './datagraph.reducer';
import { websocketReducer } from './websocket.reducer';
import { decisionPool } from './decisionPool.reducer';
import { discoverGraphs } from './discoverGraphs.reducer';
import { optimizePage } from './optimizePage.reducer';
import { aiAssistentPage } from './aiAssistentPage.reducer';
import { workflowProcessPage } from './workflowProcessPage.reducer';
import { mainLayout } from './mainLayout.reducer';
import { productOverview } from './productOverview.reducer';
import { entitySheets } from './entitySheets.reducer';
import { productOverviewRelationNetwork } from './productOverviewRelationNetwork.reducer';

const rootReducer = combineReducers({
    alert,
    authentication,
    locale,
    appData: projects,
    metaModels,
    csFunctions: csFunctions,
    files: files,
    mapping: mapping,
    userdatabase,
    dataConnector,
    dataGraph,
    dashboardData: dashboards,
    websocket: websocketReducer,
    discoverGraphs,
    optimizePage,
    aiAssistentPage,
    workflowProcessPage,
    decisionPool,
    productOverview,
    productOverviewRelationNetwork,
    entitySheets,
    mainLayout,
});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>
