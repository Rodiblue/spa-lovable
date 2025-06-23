import { CSModel, IProperty, Property } from '.';
import { v4 as uuidv4 } from 'uuid';
import { IJsonSerializable } from '../jsonSerializable';

export interface IEntity {
    id: string;
    name: string;
    description: string;
    properties: IProperty[];
    functions: null;
    indices: IIndex | null;
    hasFinalProperties(): boolean;
    copy(): IEntity;
}

export interface IIndex {
    unique: boolean;
    property: IIndexProperty[];
}

export interface IIndexProperty {
    id: string;
    name: string;
    type: string;
}

export class Entity implements IEntity, IJsonSerializable<Entity> {

    id: string;
    name: string;
    description: string;
    properties: IProperty[];
    functions: null;
    indices: IIndex | null;

    constructor(name: string = '', description: string = '') {
        this.id = uuidv4();
        this.name = name;
        this.description = description;
        this.properties = [];
        this.functions = null;
        this.indices = null;
    }

    public addDefaultPk() {
        if (!this.properties.find(p => p.name === CSModel.DEFAULT_PK)) {
            this.properties.push(new Property(CSModel.DEFAULT_PK, 'Guid', true));
        }
    }

    /*
    "entities": {
                "entity": [{
                    "@id": "a18d5e9f-4838-43f9-b0b4-0041c564f786",
                    "@name": "Typen",
                    "@description": "",
                    "properties": {
                        "property": [{
                            "@id": "4a6b88d4-e2ae-4a22-9f8e-550990e4cd2c",
                            "@name": "_uuid",
                            "@IsPrimaryKey": "True",
                            "@systemType": "System.String",
                            "@type": "String",
                            "@unit": "Standard"
                        }, ...
    */

    public fromJsonObj(json: any): Entity {
        this.id = json['@id'] ?? this.id;
        this.name = json['@name'] ?? this.name;
        this.description = json['@description'] ?? this.description;
        const properties = json['properties'];
        const indices = json['indices'];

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

        if (indices && indices['index']) {
            let idx: any = indices['index'];
            const idxProps: any[] = this.getAsArray(idx['property']).map((p) => ({ id: (p['@id']), name: p['@name'],
                                     type: p['@type'] }));
            let index: IIndex = { unique: ((idx['@unique'] === 'true') ? true : false), property: idxProps };
            this.indices = index;
        }

        // set Property.isIndexed
        this.setPropertyIsIndexed();

        return this;
    }


    /**
     * Iterate Entity.indices and set Property.isIndexed attribute from it
     */
    private setPropertyIsIndexed() {
        this.indices?.property.forEach(p => {
            let property = this.getProperty(p.id);
            if (property) {
                property.isIndexed = true;
                this.saveProperty(property);
            }
        });
    }

    /**
     * For all Entity.properties: Build Entity.indices from Property.isIndexed attribute
     * @returns {IIndex} IIndex object
     */
    private getIndicesFromProperties(): IIndex {
        let indices: IIndex;
        const indexedProperties = this.properties.filter(property => property.isIndexed === true);
        indices = {
            unique: true, property: indexedProperties.map(property => ({ id: property.id, name: property.name, type:property.type }))
        };
        return indices;
    }


    private getAsArray(jsonObj: any): any[] {
        if (Array.isArray(jsonObj)) {
            return jsonObj;
        }
        return [jsonObj];
    }

    public copy(): IEntity {
        let entityCopy = new Entity();
        entityCopy.fromJson(this.toJson());
        return entityCopy;
    }

    public fromJson(json: string): Entity {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    public toJson(): string {
        return JSON.stringify(this.toJsonObj());
    }

    public toJsonObj(): any {
        const indices = this.getIndicesFromProperties();
        let jsonObj: any = {
            '@id': this.id,
            '@name': this.name,
            '@description': this.description,
            properties: { property: this.properties.map((property) => (property as Property).toJsonObj()) },
            functions: null
        };

        if (indices.property.length > 0) { // prevent empty / incomoplete indices
            jsonObj['indices'] = {
                index: {
                    '@unique': indices.unique ? 'true' : 'false',
                    property: indices.property.map(property => ({ '@id': property.id, '@name': property.name, '@type': property.type }))
                }
            };
        }

        return jsonObj;
    }

    public hasFinalProperties(): boolean {
        return (undefined !== this.properties.find(p => p.isFinal === true));
    }

    public getProperty(id: string): IProperty | undefined {
        return this.properties.find(p => p.id === id);
    }

    private addProperty(property: IProperty) {
        this.properties.push(property);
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
        return instance instanceof Entity;
    }

}