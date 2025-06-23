// import { IModel, Model } from '../model';
// import { CSModel } from '../modeller';
import { v4 as uuidv4 } from 'uuid';
import { IJSonSerializable } from '..';

export interface INodeHighlightingObject {
    id: string;
    entity: string;
    properties: any[];
}

export class NodeHighlightingObject implements INodeHighlightingObject, IJSonSerializable<NodeHighlightingObject> {
    id: string;
    entity: string;
    properties: any[];

    // constructor(...) {
    constructor(
        id: string = '',
        entity: string ='',
        properties: any[]) {

        this.id = id ?? uuidv4();
        this.entity = entity;
        this.properties = properties;

    };

    public fromJson(json: string): NodeHighlightingObject {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    };

    fromJsonObj(json: any): NodeHighlightingObject {
        const nodeObj: INodeHighlightingObject = json as INodeHighlightingObject;
        this.id = nodeObj.id;
        this.entity = nodeObj.entity;
        this.properties = nodeObj.properties;
        return this;
    };

    toJson(): string {
        return JSON.stringify(this);
    };
};
