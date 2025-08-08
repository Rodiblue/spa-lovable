import axios from 'axios';

const extendApi = (api: any) => {

    api.getDashboardList = async (workspaceId: string) => {
        const config = {
            // headers: { 'X-Mynr-Workspace': workspaceId, 'X-Mynr-Function': functionId='00000000-0000-0000-0000-000000000000' }
            headers: { 'X-Mynr-Workspace': workspaceId, 'X-Mynr-Function': '00000000-0000-0000-0000-000000000000' }
        };
        const response = await axios.get('dashboards/dashboards', config);
        return response;
    };

    api.createDashboard = async (workspaceId: string, functionId: string) => {
        const config = {
            headers: { 'X-Mynr-Workspace': workspaceId, 'X-Mynr-Function': functionId }
        };
        // example request: {"name":"New Dashboard22","dashboard":{"Title":{"@Text":"New Dashboard22"}}}
        const data = {
            name: functionId,
            dashboard: {
                Title: { '@Text': functionId }
            }
        };
        const response = await axios.post('dashboards/dashboards', data, config);
        return response;
    };

    api.deleteDashboard = async (workspaceId: string, dashboardId: string) => {
        const config = {
            headers: { 'X-Mynr-Workspace': workspaceId }
        };
        const data = { dashboardId: dashboardId };
        const response = await axios.post('dashboards/delete/', data, config);
        return response;
    };

    return api;

};


export { extendApi as extendDashboardApi };