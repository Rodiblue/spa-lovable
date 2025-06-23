export interface IJsonSerializable<T> {
    fromJson(json: string): T;
    fromJsonObj(json: any): T;
    toJson(): string;
}