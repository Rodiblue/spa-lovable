// import { IModel, Model } from '../model';
// import { CSModel } from '../modeller';
import { v4 as uuidv4 } from 'uuid';
import { IJSonSerializable } from '..';

export interface INodeObject {
    id: string;
    name: string;
    description: string;
    entity: string;
    properties: any[];
}

export class NodeObject implements INodeObject, IJSonSerializable<NodeObject> {
    id: string;
    name: string;
    description: string;
    entity: string;
    properties: any[];


    // constructor(...) {
    constructor(
        id: string = '',
        name: string = '',
        description: string = '',
        entity: string ='',
        properties: any[] = []) {

        this.id = id ?? uuidv4();
        this.name = name;
        this.description = description;
        this.entity = entity;
        this.properties = properties;

    };

    public fromJson(json: string): NodeObject {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    };

    fromJsonObj(json: any): NodeObject {
        const nodeObj: INodeObject = json as INodeObject;
        this.id = nodeObj.id;
        this.name = nodeObj.name;
        this.description = nodeObj.description;
        this.entity = nodeObj.entity;
        this.properties = nodeObj.properties;
        return this;
    };

    toJson(): string {
        return JSON.stringify(this);
    };
};
