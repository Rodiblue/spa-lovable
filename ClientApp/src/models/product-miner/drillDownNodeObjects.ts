import { v4 as uuidv4 } from 'uuid';
import { IJSonSerializable, INodeObject } from '..';

export interface IDrillDownNodeObjects {
    id: string;
    drillDownOrder: number;
    nodeObjects: INodeObject[];
}

export class DrillDownNodeObjects implements IDrillDownNodeObjects, IJSonSerializable<DrillDownNodeObjects> {
    id: string;
    drillDownOrder: number;
    nodeObjects: INodeObject[];


    // constructor(...) {
    constructor(
        id: string = '',
        drillDownOrder: number = 0,
        nodeObjects: INodeObject[] = []) {

        this.id = id ?? uuidv4();
        this.drillDownOrder = drillDownOrder;
        this.nodeObjects = nodeObjects;

    };

    public fromJson(json: string): DrillDownNodeObjects {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    };

    fromJsonObj(json: any): DrillDownNodeObjects {
        const nodeObj: IDrillDownNodeObjects = json as IDrillDownNodeObjects;
        this.id = nodeObj.id;
        this.drillDownOrder = nodeObj.drillDownOrder;
        this.nodeObjects = nodeObj.nodeObjects;
        return this;
    };

    toJson(): string {
        return JSON.stringify(this);
    };
};
