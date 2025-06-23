import { IWorkspace } from './workspace';
import { v4 as uuidv4 } from 'uuid';
import { IJSonSerializable, Workspace } from '.';

export interface IProject {
    id: string;
    name: string;
    description: string;
    userId: string;
    workspaces: IWorkspace[];
    starred: boolean;
    imageData: string;
    created: Date | undefined;
}


export class Project implements IProject, IJSonSerializable<Project> {
    id: string;
    name: string;
    description: string;
    userId: string;
    workspaces: IWorkspace[];
    starred: boolean;
    imageData: string;
    created: Date | undefined;


    constructor(id?: string, name?: string, description?: string, userId?: string, workspaces?: IWorkspace[], starred?: boolean, imageData?: string, created?: Date) {
        this.id = id ?? uuidv4();
        this.name = name ?? '';
        this.description = description ?? '';
        this.userId = userId ?? '';
        this.workspaces = workspaces ?? [];
        this.starred = starred ?? false;
        this.created = created ?? undefined;
        this.imageData = imageData ?? '';
    }

    fromJson(json: string): Project {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    fromJsonObj(json: any): Project {
        const projectObj: IProject = (json as IProject);
        this.id = projectObj.id;
        this.name = projectObj.name;
        this.description = projectObj.description;
        this.userId = projectObj.userId;
        this.starred = projectObj.starred;
        this.imageData = projectObj.imageData;
        this.created = projectObj.created;
        if (projectObj.workspaces) {
            for (let workspaceObj of projectObj.workspaces) {
                let workspace = new Workspace();
                workspace.fromJsonObj(workspaceObj);
                this.workspaces.push(workspace);
            }
        }
        return this;
    }

    toJson(): string {
        return JSON.stringify(this);
    }



}