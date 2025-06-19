import { v4 as uuidv4 } from 'uuid';
import { IJSonSerializable } from '.';

export interface IDashboard {
    id: string;
    name: string;
    workspaceId: string;
    functionId: string;
}

export class Dashboard implements IDashboard, IJSonSerializable<Dashboard> {
    id: string;
    name: string;
    workspaceId: string;
    functionId: string;

    constructor(id?: string, name?: string, description?: string, workspaceId?: string, functionId?: string) {
        this.id = id ?? uuidv4();
        this.name = name ?? '';
        this.workspaceId = workspaceId ?? '';
        this.functionId = functionId ?? '';
    }

    fromJson(json: string): Dashboard {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    fromJsonObj(json: any): Dashboard {
        const dashboardObj: IDashboard = (json as IDashboard);
        this.id = dashboardObj.id;
        this.name = dashboardObj.name;
        this.workspaceId = dashboardObj.workspaceId;
        this.functionId = dashboardObj.functionId;
        return this;
    }

    toJson(): string {
        return JSON.stringify(this);
    }
}