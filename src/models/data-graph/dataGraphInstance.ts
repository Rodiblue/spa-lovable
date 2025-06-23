import { v4 as uuidv4 } from 'uuid';
import { IJSonSerializable } from '..';

export interface IDataGraphInstance {
    id: string;
    name: string;
    description: string;
    abbreviation: string;
    graphMLDataBase64: string;
    functionId: string;
    workspaceId: string;
    userId: string;
    created: Date;
}

export class DataGraphInstance implements IDataGraphInstance, IJSonSerializable<DataGraphInstance> {
    id: string;
    name: string;
    description: string;
    abbreviation: string;
    graphMLDataBase64: string;
    functionId: string;
    workspaceId: string;
    userId: string;
    created: Date;

    // constructor(...) {
    constructor(
        id: string = '',
        name: string = '',
        description: string = '',
        abbreviation: string = '',
        graphMlDataBase64: string = '',
        functionId: string = '',
        workspaceId: string = '',
        userId: string = '',
        created: Date = new Date()) {

        this.id = id ?? uuidv4();
        this.name = name;
        this.description = description;
        this.abbreviation = abbreviation;
        this.graphMLDataBase64 = graphMlDataBase64;
        this.functionId = functionId;
        this.workspaceId = workspaceId;
        this.userId = userId;
        this.created = created;

    };

    public fromJson(json: string): DataGraphInstance {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    };

    fromJsonObj(json: any): DataGraphInstance {
        const graphInstanceObj: IDataGraphInstance = json as IDataGraphInstance;
        this.id = graphInstanceObj.id;
        this.name = graphInstanceObj.name;
        this.description = graphInstanceObj.description;
        this.abbreviation = graphInstanceObj.abbreviation;
        this.graphMLDataBase64 = graphInstanceObj.graphMLDataBase64;
        this.functionId = graphInstanceObj.functionId;
        this.workspaceId = graphInstanceObj.workspaceId;
        this.userId = graphInstanceObj.userId;
        this.created = graphInstanceObj.created;
        return this;
    };

    toJson(): string {
        return JSON.stringify(this);
    };
};

