// import {
//     DiscoverPageNew,
//     TestDiscover,
//     OptimizePageNew,
//     ImpactPage,
//     DisplayDataPage,
//     ProfilePage,
//     ProjectsPage,
//     ProjectDetailPage,
//     ModelsPage,
//     ModellerPage,
//     AppsPage,
//     FunctionsPage,
//     FunctionsCategoriesPage,
//     FileManagerPage,
//     WorkspacePage,
//     MapperPage,
//     DashboardsPage,
//     DashboardViewerPage,
//     DashboardsDataPipesPage,
//     DataPipelinesPage,
//     DataExplorerPage,
//     MonitoringPage,
//     // OverviewPage,
//     OverviewPageNew,
//     AiAssistantPage,
//     // Test,
//     TestResizePage,
//     NavigationPage,
//     DecisionBoardPage,
//     NewComponentsTest,
// } from './pages';
import { MenuState } from './redux/actions';
import { matchPath } from 'react-router';

interface IRouteEntry {
    path: string;
    component: any; // React.Component | ConnectedComponent<any, any> | JSX.Element;
    menu: MenuState;
}


export const routes: IRouteEntry[] = [
    // {
    //     path: '/display-data',
    //     component: DisplayDataPage,
    //     menu: MenuState.MAIN
    // },
    // {
    //     path: '/profile',
    //     component: ProfilePage,
    //     menu: MenuState.MAIN
    // },
    // {
    //     path: '/spheres',
    //     component: ProjectsPage,
    //     menu: MenuState.MAIN
    // },
    // {
    //     path: '/models',
    //     component: ModelsPage,
    //     menu: MenuState.MAIN
    // },
    // {
    //     path: '/Dashboard/Viewer/:workspace_id/:dashboard_id',
    //     component: DashboardViewerPage,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/Dashboard/Viewer/:workspace_id',
    //     component: DashboardsPage,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/apps',
    //     component: AppsPage,
    //     menu: MenuState.MAIN
    // },

    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/discover/test',
    //     component: TestResizePage,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/discoverNew',
    //     component: DiscoverPageNew,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id',
    //     component: ProjectDetailPage,
    //     menu: MenuState.PROJECT
    // },
    // {
    //     path: '/spheres/:project_id/files',
    //     component: FileManagerPage,
    //     menu: MenuState.PROJECT
    // },
    // {
    //     path: '/spheres/:project_id/analysis',
    //     component: ProjectDetailPage,
    //     menu: MenuState.PROJECT
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/decisionBoard',
    //     component: DecisionBoardPage,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/productMining',
    //     component: NavigationPage,
    //     menu: MenuState.WORKSPACE
    // },
    // // {
    // //     path: '/spheres/:project_id/analysis/:workspace_id/overview',
    // //     component: OverviewPage,
    // //     menu: MenuState.WORKSPACE
    // // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/overview',
    //     component: OverviewPageNew,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/test-components',
    //     component: NewComponentsTest,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/discover-test',
    //     component: TestDiscover,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/discover',
    //     component: DiscoverPageNew,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/data-explorer',
    //     component: DataExplorerPage,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/monitoring',
    //     component: MonitoringPage,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/optimize',
    //     // component: MonitoringPage,
    //     component: OptimizePageNew,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/impact',
    //     // component: DataExplorerPage,
    //     component: ImpactPage,
    //     menu: MenuState.WORKSPACE
    // },
    // {
    //     path: '/spheres/:project_id/analysis/:workspace_id/aiAssistant',
    //     component: AiAssistantPage,
    //     menu: MenuState.WORKSPACE
    // },
    // // {
    // //     path: '/spheres/:project_id/analysis/:workspace_id/aiAssistantNew',
    // //     component: Test,
    // //     menu: MenuState.WORKSPACE
    // // },
    // {
    //     path: '/spheres/:project_id/datapipelines/:workspace_id',
    //     component: WorkspacePage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/spheres/:project_id/datapipelines/:workspace_id/functions',
    //     component: FunctionsPage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/functionCategories',
    //     component: FunctionsCategoriesPage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/spheres/:project_id/datapipelines/:workspace_id/mapper',
    //     component: MapperPage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/spheres/:project_id/datapipelines/:workspace_id/modeller',
    //     component: ModellerPage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/spheres/:project_id/datapipelines',
    //     component: DataPipelinesPage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/Dashboard/Index/:workspace_id',
    //     component: DashboardsDataPipesPage,
    //     menu: MenuState.DATAPIPE
    // }

    // {
    //     path: '/spheres/:project_id/datapipes',
    //     component: DataPipesPage,
    //     menu: MenuState.PROJECT
    // },
    // {
    //     path: '/spheres/:project_id/datapipes/:datapipe_id/dashboards/Index',
    //     component: DashboardsDataPipesPage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/spheres/:project_id/datapipes/:datapipe_id/mapper',
    //     component: MapperPage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/spheres/:project_id/datapipes/:datapipe_id/model',
    //     component: ModellerPage,
    //     menu: MenuState.DATAPIPE
    // },
    // {
    //     path: '/spheres/:project_id/datapipes/:datapipe_id/functions',
    //     component: FunctionsPage,
    //     menu: MenuState.DATAPIPE
    // }
];


/**
 *
 * @param {string} pathname URL path
 * @returns {MenuState} The menu state for path
 */
export const getMenuStateForLocation = (pathname: string): MenuState => {
    let menuStateResult: MenuState = MenuState.MAIN;
    routes.forEach(item => {
        const match: any = matchPath(pathname, item.path);
        if (match && match.isExact) {
        // if (match) {
            menuStateResult = item.menu;
        }
    });
    return menuStateResult;
};



/**
 *
 * @param {string} pathname URL path
 * @returns {string|null} The workspace id from the URL or null
 */
export const getWorkspaceIdFromLocation = (pathname: string): string | null => {
    let workspaceId: string | null = null;
    routes.forEach(item => {
        const match: any = matchPath(pathname, item.path);
        if (match && match.isExact) {
            if (match.params && match.params.workspace_id) {
                workspaceId = match.params.workspace_id;
            }
        }
    });
    return workspaceId;

};


// /**
//  *
//  * @param {string} pathname URL path
//  * @returns {string|null} The data-pipe id from the URL or null
//  */
// export const getDataPipeIdFromLocation = (pathname: string): string | null => {
//     let datapipeId: string | null = null;
//     routes.forEach(item => {
//         const match: any = matchPath(pathname, item);
//         if (match && match.isExact) {
//             if (match.params && match.params.datapipe_id) {
//                 datapipeId = match.params.datapipe_id;
//             }
//         }
//     });
//     return datapipeId;
// };
