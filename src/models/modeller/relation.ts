import { IProperty, IJSonSerializable, Property, IEntity, CSModel } from '.';
import { v4 as uuidv4 } from 'uuid';

export interface IRelation {
    id: string;
    name: string;
    description: string;
    sourceName: string;
    targetName: string;
    properties: IProperty[];
    functions: null;
    source?: IEntity;
    target?: IEntity;
    setSource(source: IEntity): void;
    setTarget(target: IEntity): void;
    hasFinalProperties(): boolean;
    copy(withSourceTarget: boolean): IRelation;
}


export class Relation implements IRelation, IJSonSerializable<Relation> {

    id: string;
    name: string;
    description: string;
    sourceName: string;
    targetName: string;
    properties: IProperty[];
    functions: null;
    source?: IEntity;
    target?: IEntity;

    constructor(name: string = '', description: string = '', sourceName: string = '', targetName: string = '') {
        this.id = uuidv4();
        this.name = name;
        this.description = description;
        this.sourceName = sourceName;
        this.targetName = targetName;
        this.properties = [];
        this.functions = null;
    }

    public addDefaultPk() {
        if (!this.properties.find(p => p.name === CSModel.DEFAULT_PK)) {
            this.properties.push(new Property(CSModel.DEFAULT_PK, 'Guid', true));
        }
    }

    public copy(withSourceTarget: boolean = true): IRelation {
        let relationCopy = new Relation();
        relationCopy.fromJson(this.toJson());
        if (withSourceTarget && this.source) {
            relationCopy.source = this.source.copy();
        }
        if (withSourceTarget && this.target) {
            relationCopy.target = this.target.copy();
        }
        return relationCopy;
    }

    public fromJson(json: string): Relation {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    /*
            "relations": {
                "relation": {
                    "@id": "b5fd51c2-bb5e-4718-a868-5a735072e50b",
                    "@name": "Baugruppen_Typen",
                    "@description": "",
                    "@source-name": "Baugruppen",
                    "@target-name": "Typen",
                    "properties": null,
                    "functions": null
                }
            }
     */
    public fromJsonObj(json: any): Relation {
        this.id = json['@id'] ?? this.id;
        this.name = json['@name'] ?? this.name;
        this.description = json['@description'] ?? this.description;
        this.sourceName = json['@source-name'] ?? this.sourceName;
        this.targetName = json['@target-name'] ?? this.targetName;
        const properties = json['properties'];

        if (properties?.property) {
            if (properties.property instanceof Array) {
                properties.property.forEach((p: any) => {
                    let property: Property = new Property().fromJsonObj(p);
                    this.addProperty(property);
                });
            } else {
                let property: Property = new Property().fromJsonObj(properties.property);
                this.addProperty(property);
            }
        }

        return this;
    }

    public toJson(): string {
        return JSON.stringify(this.toJsonObj());
    }

    public toJsonObj(): any {
        let jsonObj = {
            '@id': this.id,
            '@name': this.name,
            '@description': this.description,
            '@source-name': this.sourceName,
            '@target-name': this.targetName,
            properties: { property: this.properties.map((property) => (property as Property).toJsonObj()) }
        };
        return jsonObj;
    }

    private addProperty(property: IProperty) {
        this.properties.push(property);
    }

    public getProperty(id: string): IProperty | undefined {
        return this.properties.find(p => p.id === id);
    }

    private updateProperty(property: IProperty) {
        this.properties.splice(this.properties.findIndex(p => p.id === property.id), 1, property);
    }

    public saveProperty(property: IProperty) {
        if (typeof this.getProperty(property.id) === 'undefined') {
            this.addProperty(property);
        } else {
            this.updateProperty(property);
        }
    }

    public deleteProperty(property: IProperty) {
        this.properties = this.properties.filter(p => p.id !== property.id);
    }


    public static isInstance(instance: any): boolean {
        return instance instanceof Relation;
    }

    public setSource(source: IEntity): void {
        this.source = source;
        this.sourceName = source.name;
    }

    public setTarget(target: IEntity): void {
        this.target = target;
        this.targetName = target.name;
    }

    public hasFinalProperties(): boolean {
        return (undefined !== this.properties.find(p => p.isFinal === true));
    }

}