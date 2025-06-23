import { SystemType, PropertyType, PropertyUnit, IJSonSerializable, propertyType2SystemType } from '.';
import { v4 as uuidv4 } from 'uuid';

export interface IProperty {
    id: string;
    name: string;
    isPrimaryKey: boolean;
    /**
     * @deprecated use "type" instead!
     */
    systemType: SystemType;
    type: string;
    unit: string;
    isIndexed: boolean;
    isFinal: boolean;
}


export class Property implements IProperty, IJSonSerializable<Property> {

    id: string;
    name: string;
    isPrimaryKey: boolean;
    /**
     * @deprecated use "type" instead!
     */
    systemType: SystemType;
    type: string;
    unit: string;
    isIndexed: boolean;
    isFinal: boolean;

    constructor(name: string = '', type: PropertyType = 'String', isPrimary: boolean = false, unit: PropertyUnit = 'Standard', isIndexed: boolean = false, isFinal: boolean = false) {
        this.id = uuidv4();
        this.name = name;
        this.isPrimaryKey = isPrimary;
        this.systemType = propertyType2SystemType(type);
        this.type = type.toString();
        this.unit = unit.toString();
        this.isIndexed = isIndexed;
        this.isFinal = isFinal;
    }

    public fromJson(json: string): Property {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    /*
        "@id": "4a6b88d4-e2ae-4a22-9f8e-550990e4cd2c",
        "@name": "_uuid",
        "@IsPrimaryKey": "True",
        "@systemType": "System.String",
        "@type": "String",
        "@unit": "Standard"
    */
    public fromJsonObj(json: any): Property {
        this.id = json['@id'] ?? this.id;
        this.name = json['@name'] ?? this.name;
        this.isPrimaryKey = (json['@IsPrimaryKey'] && json['@IsPrimaryKey'] === 'True' ? true : false);
        this.systemType = json['@systemType'] ?? this.systemType;
        this.type = json['@type'] ?? this.type;
        this.unit = json['@unit'] ?? this.unit;
        this.isFinal = json['@IsFinal'] ?? this.isFinal;
        return this;
    }

    public toJson(): string {
        return JSON.stringify(this.toJsonObj());
    }

    public toJsonObj(): any {
        let jsonObj = {
            '@id': this.id,
            '@name': this.name,
            '@IsPrimaryKey': this.isPrimaryKey ? 'True' : 'False',
            '@systemType': this.systemType,
            '@type': this.type,
            '@unit': this.unit,
            '@IsFinal': this.isFinal
        };
        return jsonObj;
    }
}