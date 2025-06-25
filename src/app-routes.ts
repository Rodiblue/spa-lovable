import {
    MainPage,
} from './pages';
import { MenuState } from './redux/actions';
import { matchPath } from 'react-router';

interface IRouteEntry {
    path: string;
    component: any; // React.Component | ConnectedComponent<any, any> | JSX.Element;
    menu: MenuState;
}


export const routes: IRouteEntry[] = [
    {
        path: '/main',
        component: MainPage,
        menu: MenuState.MAIN
    },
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
