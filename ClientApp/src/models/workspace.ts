import { IModel, Model } from './model';
import { v4 as uuidv4 } from 'uuid';
import { CSModel } from './modeller';
import { IJSonSerializable } from '.';

export interface IWorkspace {
    id: string;
    name: string;
    description: string;
    projectId: string;
    models: IModel[];
    isSolution: boolean;
    isPublic: boolean;
    hasDataServiceDB: () => boolean;
    isModelFinal: () => boolean;
    getCurrentModel: () => IModel;
}


export class Workspace implements IWorkspace, IJSonSerializable<Workspace> {
    id: string;
    name: string;
    description: string;
    isSolution: boolean;
    isPublic: boolean;
    projectId: string;
    models: IModel[];

    constructor(id: string = '', projectId: string = '', name: string = '', description: string = '', isSolution: boolean = false, isPublic: boolean = false, models: IModel[] = []) {
        this.id = id ?? uuidv4();
        this.projectId = projectId;
        this.name = name;
        this.description = description;
        this.isSolution = isSolution;
        this.isPublic = isPublic;
        this.models = models;
    }

    public fromJson(json: string): Workspace {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    fromJsonObj(json: any): Workspace {
        const workspaceObj: IWorkspace = json as IWorkspace;
        this.id = workspaceObj.id;
        this.projectId = workspaceObj.projectId;
        this.name = workspaceObj.name;
        this.description = workspaceObj.description;
        this.isSolution = workspaceObj.isSolution;
        this.isPublic = workspaceObj.isPublic;
        if (workspaceObj.models) {
            for (let modelObj of workspaceObj.models) {
                let model = new Model();
                model.fromJsonObj(modelObj);
                this.models.push(model);
            }
        }
        return this;
    }

    toJson(): string {
        return JSON.stringify(this);
    }


    public createModel() {
        let model = new Model();
        model.workspaceId = this.id;
        model.name = Model.DEFAULT_NAME;
        this.models.push(model);
    }

    public getCurrentModel(): IModel {
        if (this.models.length === 0) {
            this.createModel();
        }
        let models: IModel[] = [...this.models];
        models.sort((m1: IModel, m2: IModel) => {
            if (m1.version > m2.version) {
                return -1;
            }
            if (m1.version < m2.version) {
                return 1;
            }
            return 0;
        });
        return models[0];
    }

    public hasDataServiceDB(): boolean {
        const model: IModel = this.getCurrentModel();
        return model.hasDataServiceDB;
    }

    public isModelFinal(): boolean {
        const model: IModel = this.getCurrentModel();
        return model.isFinal;
    }

    public getCurrentCSModel() {
        let csModel = new CSModel();

        let currentModel = this.getCurrentModel();
        csModel = currentModel!.getCsModel();

        return csModel;
    }

}
