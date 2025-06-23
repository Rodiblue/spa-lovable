import { v4 as uuidv4 } from 'uuid';
import { IJSonSerializable } from '.';
import { getIsoDateString } from '../utils/datetime';
import { CSModel } from './modeller';

export interface IModel {
    id: string;
    version: number;
    name: string;
    workspaceId: string;
    jsonData: string;
    isFinal: boolean;
    hasDataServiceDB: boolean;
    publicModelId: string;
    getCsModel(): CSModel;
    setCsModel(csModel: CSModel): void;
}

export class Model implements IModel, IJSonSerializable<Model> {

    id: string;
    version: number;
    name: string;
    workspaceId: string;
    jsonData: string;
    isFinal: boolean;
    hasDataServiceDB: boolean;
    publicModelId: string;
    csModel: CSModel | undefined;

    public static DEFAULT_NAME: string = 'model_' + getIsoDateString().replaceAll('-', '');

    constructor() {
        this.id = uuidv4();
        this.version = 0;
        this.name = '';
        this.workspaceId = '';
        this.jsonData = '';
        this.isFinal = false;
        this.hasDataServiceDB = false;
        this.publicModelId = '';
    }

    public fromJson(json: string): Model {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    fromJsonObj(json: any): Model {
        const modelObj: IModel = json as IModel;
        this.id = modelObj.id;
        this.version = modelObj.version;
        this.name = modelObj.name;
        this.workspaceId = modelObj.workspaceId;
        this.jsonData = modelObj.jsonData;
        this.isFinal = modelObj.isFinal;
        this.hasDataServiceDB = modelObj.hasDataServiceDB;
        this.publicModelId = modelObj.publicModelId;
        return this;
    }

    toJson(): string {
        return JSON.stringify(this);
    }

    getCsModel(): CSModel {
        let model: CSModel;
        if (!this.csModel) {
            model = new CSModel();
            let jsonModel = (this.jsonData && this.jsonData !== '') ? this.jsonData : '{}';
            model.fromJson(jsonModel);
        } else {
            model = this.csModel;
        }

        model.publicModelId = this.publicModelId;
        model.isFinal = this.isFinal;
        model.name = this.name;
        this.csModel = model;

        return model;
    }

    setCsModel(csModel: CSModel): void {
        this.csModel = csModel;
    }
}