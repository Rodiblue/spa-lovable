import { IEntity } from './modeller/entity';
import { IRelation } from './modeller/relation';
import { IDataSource } from './dataConnector';
import { CSModel } from './modeller';

export default interface IMapping {
    workspaceId: string;
    entities: IMappingEntity[];
    relations: IMappingRelation[];
}
// export interface IDataSource {
//     id: string;
//     name: string;
//     type: string;
// }
export interface IMappingEntity {
    name: string;
    append: boolean;
    dataSource: IDataSource;
    properties: IMappingProperty[];
    setPropertyMapping(entityProperty: string, columnName: string, dbColumnName: string): void;
    setEntityDataSource(dataSource: IDataSource): void;
    clearPropertyMapping(): void;
}
export interface IMappingProperty {
    name: string;           // name in model
    columnName: string;    // "name in data source (z.b. spaltenname)"
    dbColumnName: string;
    convertToText: boolean;  // ::text if entity field type or not equal to selected datatype and either entity field or selected datatype is text (string)
}
export interface IMappingRelation {
    name: string;
    append: boolean;
    dataSource: IDataSource;
    properties: IMappingProperty[];
    entityColumns: IMappingEntityColumn[];
    setPropertyMapping(entityProperty: string, columnName: string, dbColumnName: string): void;
    // setEntityColumn(tableName: string, primaryKey: IMappingProperty[]): void;
    setRelationDataSource(dataSource: IDataSource): void;
    clearPropertyMapping(): void;
};
export interface IMappingEntityColumn {
    tableName: string;
    primaryKey: IMappingProperty[];
    setPropertyMapping(entityProperty: string, columnName: string, dbColumnName: string): void;
}

export class Mapping implements IMapping {

    workspaceId: string;
    entities: IMappingEntity[];
    relations: IMappingRelation[];

    constructor(workspaceId: string, entities?: IMappingEntity[], relations?: IMappingRelation[]) {
        this.workspaceId = workspaceId;
        this.entities = [];
        this.relations = [];

        if (entities) {
            for (const entity of entities) {
                let mappingEntity = new MappingEntity(entity.name, entity.dataSource, entity.append ?? true);
                mappingEntity.setPropertiesMapping(entity.properties);
                this.entities.push(mappingEntity);
            }
        }
        if (relations) {
            for (const relation of relations) {
                let mapRelation = new MappingRelation(relation.name, relation.dataSource, relation.append ?? true);
                mapRelation.setPropertiesMapping(relation.properties);
                if (relation.entityColumns) {
                    mapRelation.setEntityColumnsMapping(relation.entityColumns);
                }

                this.relations.push(mapRelation);
            }

        }
    }

    /**
     * Get mapping (MappingEntity) for IEntity
     *
     * @param {IEntity} entity The entity
     * @returns {MappingEntity|null} MappingEntity if it exists
     */
    getMappingEntity(entity: IEntity): MappingEntity | null {
        let mappingEntity = this.entities?.find(e => e.name === entity.name);
        return (mappingEntity) ? mappingEntity as MappingEntity : null;
    }

    /**
     * Get mapping (MappingRelation) for IRelation
     *
     * @param {IRelation} relation The entity
     * @returns {MappingEntity|null} MappingRelation if it exists
     */
    getMappingRelation(relation: IRelation): MappingRelation | null {
        let mappingRelation = this.relations?.find(r => r.name === relation.name);
        return (MappingRelation) ? mappingRelation as MappingRelation : null;
    }

    /**
     * Update mapping for an entity
     * @param {IEntity} entity The entity to be updated
     * @param {IFile} dataSource The used datasource in this mapping
     * @param {string} entityProperty The mapped entity.property
     * @param {string} columnName The datasource column assigned to entity.property
     * @param {string} dbColumnName The datasource column assigned to entity.property
     */
    updateEntityMapping(entity: IEntity, dataSource: IDataSource, entityProperty: string, columnName: string, dbColumnName: string): void {
        let modEntity = this.entities.find(e => e.name === entity.name);
        if (!modEntity) {
            modEntity = new MappingEntity(entity.name, dataSource);
            this.entities.push(modEntity);
        }
        modEntity.setPropertyMapping(entityProperty, columnName, dbColumnName);
    }

    /**
     * Update mapping for an entity
     * @param {IRelation} relation The entity to be updated
     * @param {DataSource} dataSource The used datasource in this mapping
     * @param {string} entityProperty The mapped entity.property
     * @param {string} columnName The datasource column assigned to entity.property
     * @param {string} dbColumnName The datasource column assigned to entity.property
     */
    updateRelationMapping(relation: IRelation, dataSource: IDataSource, entityProperty: string, columnName: string, dbColumnName: string): void {
        let modRelation = this.relations.find(r => r.name === relation.name);
        if (!modRelation) {
            modRelation = new MappingRelation(relation.name, dataSource);
            this.relations.push(modRelation);
        }
        modRelation.setPropertyMapping(entityProperty, columnName, dbColumnName);
    }

    /**
     * Check if data type in model and data are mappable.
     * Possible entity.property.type values are:
     *
     * - Numeric
     * - String
     * - DateTime
     * - Date
     * - Integer
     * - Guid
     *
     * @param {string} modelType Data type in model
     * @param {string} mappedType Data type in data
     * @returns {boolean} Whether data type in model and data are mappable
     */
    static isDataTypeMappable(modelType: string, mappedType: string): boolean {
        modelType = modelType.replace('System.', '').toLowerCase();
        mappedType = mappedType.toLowerCase();

        if (modelType === mappedType) {
            return true;
        }

        // everything can be put into string
        if (modelType === 'string') {
            return true;
        }

        if (modelType === 'numeric') {
            if (mappedType === 'integer') {
                return true;
            }
            if (mappedType === 'double') {
                return true;
            }
        }

        // #560 DateTime <-> Date
        if (modelType === 'date') {
            if (mappedType === 'datetime') {
                return true;
            }
        }

        // #560 DateTime <-> Date
        if (modelType === 'datetime') {
            if (mappedType === 'date') {
                return true;
            }
        }

        return false;
    }

    static isDateMappedToDatetime(modelType: string, mappedType: string): boolean {
        modelType = modelType.replace('System.', '').toLowerCase();
        mappedType = mappedType.toLowerCase();

        if (modelType === 'date' && mappedType === 'datetime') {
            return false;
        }

        return true;
    }

    static isDatetimeMappedToDate(modelType: string, mappedType: string): boolean {
        modelType = modelType.replace('System.', '').toLowerCase();
        mappedType = mappedType.toLowerCase();

        if (modelType === 'datetime' && mappedType === 'date') {
            return false;
        }

        return true;
    }

    /**
     * Update mapping for Relation EntityColumn
     * @param {IRelation} selectedRelation The Relation to be updated
     * @param {IDataSource} dataSource DataSource
     * @param {string} entityName The Relation entity to be updated
     * @param {string} entityProperty The mapped entity.property
     * @param {string} columnName The datasource column assigned to entity.property
     * @param {string} dbColumnName The datasource column assigned to entity.property
     * @param {boolean} convertToText either convert to text
     */
    setRelationEntityColumn(selectedRelation: IRelation, dataSource: IDataSource, entityName: string, entityProperty: string, columnName: string, dbColumnName: string, convertToText: boolean) {
        console.log('setRelationEntityCol start', entityName);
        let relation = this.relations.find(r => r.name === selectedRelation.name);
        if (!relation) {
            relation = new MappingRelation(selectedRelation.name, dataSource);
            this.relations.push(relation);
        }
        let modRelEntityColumn = this.relations.find(r => r.name === selectedRelation.name)?.entityColumns.find(e => e.tableName === entityName);

        if (!modRelEntityColumn) {
            let modRelEntityColumn = new MappingEntityColumn(entityName, []);
            this.relations.find(r => r.name === selectedRelation.name)?.entityColumns.push(modRelEntityColumn);
        } else {
            modRelEntityColumn.tableName = entityName;
        }

        let pmrKey = this.relations.find(r => r.name === selectedRelation.name)?.entityColumns.find(e => e.tableName === entityName)?.primaryKey.find(p => p.name === entityProperty);
        if (!pmrKey) {
            let mappingProperty = new MappingProperty(entityProperty, columnName, dbColumnName!, convertToText);
            this.relations.find(r => r.name === selectedRelation.name)?.entityColumns.find(e => e.tableName === entityName)?.primaryKey.push(mappingProperty);
        } else {
            pmrKey.columnName = columnName;
            pmrKey.dbColumnName = dbColumnName;
        }
    }


    hasUnmappedElements(model: CSModel | undefined): boolean {
        if (!model) {
            return true;
        }
        if (this.entities.length !== model.entities.length || this.relations.length !== model.relations.length) {
            return true;
        }

        try {
            for (const entity of this.entities) {
                const modelEntity = model.getEntityByName(entity.name);
                // FILTER _uuid
                let modelEntityProps = modelEntity?.properties.map(p => p.name).filter(p => p !== CSModel.DEFAULT_PK);
                let mapperEntityProps = entity.properties.map(p => p.name).filter(p => p !== CSModel.DEFAULT_PK);
                if (mapperEntityProps.length !== modelEntityProps.length) {
                    return true;
                }
            }
            for (const relation of this.relations) {
                const modelRelation = model.getRelationByName(relation.name);
                // FILTER _uuid
                let modelRelationProps = modelRelation?.properties.map(p => p.name).filter(p => p !== CSModel.DEFAULT_PK);
                let mapperRelationProps = relation.properties.map(p => p.name).filter(p => p !== CSModel.DEFAULT_PK);
                if (mapperRelationProps.length !== modelRelationProps.length) {
                    console.log('hasUnmappedElements - different property count on relation ' + relation.name);
                    return true;
                }
            }
        } catch (error) {
            // console.log(error);
        }
        return false;
    }

}

export class MappingEntityColumn implements IMappingEntityColumn {
    tableName: string;
    primaryKey: IMappingProperty[];

    constructor(tableName?: string, primaryKey?: IMappingProperty[]) {

        if (tableName && primaryKey) {
            this.tableName = tableName;
            this.primaryKey = primaryKey;
        } else {
            this.tableName = '';
            this.primaryKey = [];
        }
    }

    setPropertyMapping(entityProperty: string, columnName: string, dbColumnName: string): void {
        // mapped column = null -> delete property from mapping
        if (columnName === null) {
            this.primaryKey = this.primaryKey.filter(e => e.name !== entityProperty);
        } else {
            let propMapping = this.primaryKey.find(e => e.name === entityProperty);
            if (!propMapping) {
                propMapping = new MappingProperty(entityProperty, columnName, dbColumnName);
                this.primaryKey.push(propMapping);
            } else {
                propMapping.columnName = columnName;
                propMapping.dbColumnName = dbColumnName;
                propMapping.name = entityProperty;
            }
        }
    }


}


export class MappingEntity implements IMappingEntity {

    name: string;
    append: boolean;
    dataSource: IDataSource;
    properties: IMappingProperty[];

    constructor(name: string, dataSource: IDataSource, append: boolean = false) {
        this.name = name;
        this.append = append;
        this.properties = [];
        this.dataSource = dataSource;
    }


    setPropertiesMapping(properties: IMappingProperty[]) {
        for (const prop of properties) {
            this.setPropertyMapping(prop.name, prop.columnName, prop.dbColumnName);
        }
    }

    clearPropertyMapping() {
        this.properties = [];
    }

    setPropertyMapping(entityProperty: string, columnName: string, dbColumnName: string): void {
        // mapped column = null -> delete property from mapping
        if (columnName === null) {
            this.properties = this.properties.filter(e => e.name !== entityProperty);
        } else {
            let propMapping = this.properties.find(e => e.name === entityProperty);
            if (!propMapping) {
                propMapping = new MappingProperty(entityProperty, columnName, dbColumnName);
                this.properties.push(propMapping);
            } else {
                propMapping.columnName = columnName;
                propMapping.name = entityProperty;
                propMapping.dbColumnName = dbColumnName;
            }
        }
    }

    setEntityDataSource(dataSource: IDataSource) {
        // console.log('mapping-Object: setEntityDataSource', dataSource);
        if (dataSource) {
            this.dataSource = dataSource;
        }
    }

}

export class MappingRelation implements IMappingRelation {

    name: string;
    append: boolean;
    dataSource: IDataSource;
    properties: IMappingProperty[];
    entityColumns: IMappingEntityColumn[];

    constructor(name: string, dataSource: IDataSource, append: boolean = false) {
        this.name = name;
        this.append = append;
        this.properties = [];
        this.entityColumns = [];
        this.dataSource = dataSource;
    }

    setPropertiesMapping(properties: IMappingProperty[]) {
        for (const prop of properties) {
            this.setPropertyMapping(prop.name, prop.columnName, prop.dbColumnName);
        }
    }

    clearPropertyMapping() {
        this.properties = [];
        this.entityColumns = [];
    }

    setPropertyMapping(entityProperty: string, columnName: string, dbColumnName: string): void {
        // mapped column = null -> delete property from mapping
        if (columnName === null) {
            this.properties = this.properties.filter(e => e.name !== entityProperty);
        } else {
            let propMapping = this.properties.find(e => e.name === entityProperty);
            if (!propMapping) {
                propMapping = new MappingProperty(entityProperty, columnName, dbColumnName);
                this.properties.push(propMapping);
            } else {
                propMapping.columnName = columnName;
                propMapping.name = entityProperty;
                propMapping.dbColumnName = dbColumnName;
            }
        }
    }

    setRelationDataSource(dataSource: IDataSource) {
        if (dataSource) {
            this.dataSource = dataSource;
        }
    }

    setEntityColumnsMapping(entityColumns: IMappingEntityColumn[]) {
        for (const entityColumn of entityColumns) {

            this.setEntityColumnMapping(entityColumn.tableName, entityColumn.primaryKey);
        }

    }

    setEntityColumnMapping(tableName: string, mappingProperties: IMappingProperty[]) {
        mappingProperties.forEach(m => {
            // filter if null
            if (m.columnName === null) {
                this.entityColumns.filter(ent => ent.tableName !== tableName);
            } else {
                let entityColumn = this.entityColumns.find(e => e.tableName === tableName);
                if (!entityColumn) {
                    entityColumn = new MappingEntityColumn(tableName, mappingProperties);
                } else {
                    entityColumn.tableName = tableName;
                    entityColumn.primaryKey = mappingProperties;
                }
                if (!this.entityColumns.find(e => e.tableName === tableName)){
                    this.entityColumns.push(entityColumn);
                }
            }
        });
    }
}

export class MappingProperty implements IMappingProperty {
    name: string;
    columnName: string;
    dbColumnName: string;
    convertToText: boolean;  // ::text if entity field type or not equal to selected datatype and either entity field or selected datatype is text (string)


    constructor(name: string, columnName: string, dbColumnName: string, isConvertToText: boolean = false) {
        this.name = name;
        this.columnName = columnName;
        this.dbColumnName = dbColumnName;
        this.convertToText = isConvertToText;
    }

}

// export class DataSource implements IDataSource {
//    id: string;
//    name: string;
//    type: string;
//
//    constructor(id: string, name: string, type: string = 'file') {
//        this.id = id;
//        this.name = name;
//        this.type = type;
//    }
// }