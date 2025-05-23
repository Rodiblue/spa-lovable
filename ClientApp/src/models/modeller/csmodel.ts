import { IEntity, IRelation, IJSonSerializable, Entity, Relation, ModelValidator } from '.';
import { v4 as uuidv4 } from 'uuid';

export interface IModellerModel {
    id: string;
    name: string;
    xmlHeader: IXmlHeader;
    modelScript: IModelScript;
    entities: IEntity[];
    relations: IRelation[];
    publicModelId: string | undefined;
    isFinal: boolean;
    hasFinalProperties(): boolean;
}

interface IXmlHeader {
    version: string;
    encoding: string;
}

interface IModelScript {
    modelId: string;
    content: string;
}



export class CSModel implements IModellerModel, IJSonSerializable<CSModel> {

    static readonly DEFAULT_PK: string = '_uuid';

    id: string;
    name: string;
    xmlHeader: IXmlHeader;
    modelScript: IModelScript;
    entities: IEntity[];
    relations: IRelation[];
    publicModelId: string | undefined;
    isFinal: boolean;

    modelValidator: ModelValidator;

    constructor() {
        this.id = uuidv4();
        this.name = '';
        this.xmlHeader = { version: '1.0', encoding: 'UTF-8' };
        this.modelScript = { modelId: '', content: '' };
        this.entities = [];
        this.relations = [];
        this.isFinal = false;

        this.modelValidator = new ModelValidator();
    }

    public copy(): CSModel {
        let modelCopy = new CSModel();
        modelCopy.name = this.name;
        modelCopy.isFinal = this.isFinal;
        modelCopy.fromJson(this.toJson());
        return modelCopy;
    }

    public fromJson(json: string): CSModel {
        if (json === "" || !json || json === undefined){
            return this;
        }
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    public fromJsonObj(json: any): CSModel {
        const xml = json['?xml'] ?? undefined;
        if (xml) {
            this.xmlHeader.version = xml['@version'] ?? this.xmlHeader.version;
            this.xmlHeader.encoding = xml['@encoding'] ?? this.xmlHeader.encoding;
        }

        const modelObj = json['mynr-model'] ?? undefined;
        if (modelObj) {
            this.id = modelObj['@id'];

            this.modelScript = {
                modelId: modelObj['model-script']['@model-id'],
                content: modelObj['model-script']['@content']
            };

            const entityRelObj = modelObj['entity-model'] ?? undefined;
            const entities = entityRelObj?.entities;

            if (entities?.entity) {
                if (entities.entity instanceof Array) {
                    entities.entity.forEach((e: any) => {
                        let entity: Entity = new Entity().fromJsonObj(e);
                        this.addEntity(entity);
                    });
                } else {
                    let entity: Entity = new Entity().fromJsonObj(entities.entity);
                    this.addEntity(entity);
                }
            }

            const relations = entityRelObj?.relations;
            if (relations?.relation) {
                if (relations.relation instanceof Array) {
                    relations.relation.forEach((r: any) => {
                        let relation: IRelation = new Relation().fromJsonObj(r);
                        this.addRelation(relation);

                    });
                } else {
                    let relation: Relation = new Relation().fromJsonObj(relations.relation);
                    this.addRelation(relation);
                }
            }

        }
        return this;
    }


    public toJson(): string {
        return JSON.stringify(this.toJsonObj());
    }


    public toJsonObj(): string {
        let modelObj: any = { '?xml': {}, 'mynr-model': { 'model-script': {}, 'entity-model': {} } };
        modelObj['?xml']['@version'] = this.xmlHeader.version;
        modelObj['?xml']['@encoding'] = this.xmlHeader.encoding;
        modelObj['mynr-model']['@id'] = this.id;
        modelObj['mynr-model']['model-script']['@model-id'] = this.modelScript.modelId;
        modelObj['mynr-model']['model-script']['@content'] = this.modelScript.content;

        let entityList: any[] = this.entities.map(entity => (entity as Entity).toJsonObj());
        let relationList: any[] = this.relations.map(relation => (relation as Relation).toJsonObj());

        modelObj['mynr-model']['entity-model'] = { '@model-id': this.modelScript.modelId, entities: { entity: entityList }, relations: { relation: relationList } };

        return modelObj;
    }

    public getEntityById(id: string): IEntity {
        const entity: IEntity | undefined = this.entities.find((e) => e.id === id);
        if (!entity) {
            throw new Error(`No source entity with id ${id} found`);
        };
        return entity;
    }

    public getRelationById(id: string): IRelation {
        const relation: IRelation | undefined = this.relations.find((e) => e.id === id);
        if (!relation) {
            throw new Error(`No source entity with id ${id} found`);
        };
        return relation;
    }

    public getEntityByName(name: string): IEntity {
        const entity: IEntity | undefined = this.entities.find((e) => e.name === name);
        if (!entity) {
            throw new Error(`No source entity with name ${name} found`);
        };
        return entity;
    }

    public getRelationByName(name: string): IRelation {
        const relation: IRelation | undefined = this.relations.find((e) => e.name === name);
        if (!relation) {
            throw new Error(`No source entity with name ${name} found`);
        };
        return relation;
    }

    public setEntityObjectsInRelation(relation: IRelation): IRelation {
        if (relation.sourceName) {
            const sourceEntity: IEntity = this.getEntityByName(relation.sourceName);
            relation.setSource(sourceEntity);
        }
        if (relation.targetName) {
            const targetEntity: IEntity = this.getEntityByName(relation.targetName);
            relation.setTarget(targetEntity);
        }
        return relation;
    }

    public addEntity(entity: IEntity) {
        this.entities.push(entity);
    }

    public deleteEntity(entity: IEntity) {
        const newEntities = this.entities.filter(e => e.id !== entity.id);
        this.deleteRelationsWithEntity(entity);
        this.entities = newEntities;
    }


    private deleteRelationsWithEntity(entity: IEntity) {
        const relations = this.relations.filter(r => r.source?.id === entity.id || r.target?.id === entity.id);
        for (const rel of relations) {
            this.deleteRelation(rel);
        }
    }


    public updateEntity(entity: IEntity) {
        const index = this.entities.findIndex(e => e.id === entity.id);
        this.entities[index] = entity;
        this.updateRelationsWithEntity(entity);
    }

    private updateRelationsWithEntity(entity: IEntity) {
        const relations = this.relations.filter(r => r.source?.id === entity.id || r.target?.id === entity.id);
        for (const rel of relations) {
            if (rel.source?.id === entity.id) {
                rel.setSource(entity);
            }
            if (rel.target?.id === entity.id) {
                rel.setTarget(entity);
            }
            this.updateRelation(rel);
        }
    }

    public updateRelation(relation: IRelation) {
        const index = this.relations.findIndex(r => r.id === relation.id);
        this.relations[index] = relation;
    }

    public addRelation(relation: IRelation) {
        relation = this.setEntityObjectsInRelation(relation);
        this.relations.push(relation);
    }

    public deleteRelation(relation: IRelation) {
        const newRelations = this.relations.filter(r => r.id !== relation.id);
        this.relations = newRelations;
    }

    public hasFinalProperties(): boolean {
        let hasFinalProps = false;
        this.entities.forEach(e => {
            hasFinalProps = hasFinalProps || e.hasFinalProperties();
        });
        this.relations.forEach(r => {
            hasFinalProps = hasFinalProps || r.hasFinalProperties();
        });
        return hasFinalProps;

    }

    public validate(): boolean {
        return this.modelValidator.validate(this);
    }

    public getValidationErrors(): Record<string, string[]> {
        return this.modelValidator.getErrorMessages();
    }
}