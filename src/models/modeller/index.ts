import { IModellerModel as ModellerInterface, CSModel } from './csmodel';
import { IEntity as EntityInterface, Entity } from './entity';
import { IProperty as PropertyInterface, Property } from './property';
import { IRelation as RelationInterface, Relation } from './relation';
import { IJsonSerializable as JsonSerializableInterface } from '../jsonSerializable';

export type IJSonSerializable<T> = JsonSerializableInterface<T>;
export type IModellerModel = ModellerInterface;
export type IEntity = EntityInterface;
export type IProperty = PropertyInterface;
export type IRelation = RelationInterface;
export * from './types';
export * from './modelValidator';
export { CSModel, Entity, Relation, Property };