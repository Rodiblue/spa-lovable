import { IJsonSerializable } from './jsonSerializable';
import { v4 as uuidv4 } from 'uuid';

type JsType = 'string' | 'number' | 'date' | 'boolean' | 'object' | 'datetime';

export interface IUserDatabase {
    workspaceId: string;
    tables: ITable[];
    updateId: string;
}

export interface ITable {
    name: string;
    schema: string;
    columns: IColumn[];
    columns_uuid: string[];
    columns_text: string[];
    columns_bool: string[];
    columns_int: string[];
    columns_numeric: string[];
    columns_date: string[];
    columns_datetime: string[];
}

export interface IColumn {
    name: string;
    type: string;
    getJsType(): JsType;
}

export class UserDatabase implements IUserDatabase, IJsonSerializable<UserDatabase> {

    workspaceId: string;
    tables: ITable[];
    updateId: string;

    constructor(workspaceId: string) {
        this.tables = [];
        this.workspaceId = workspaceId;
        this.updateId = uuidv4();
    }

    fromJson(json: string): UserDatabase {
        const jsonObj = JSON.parse(json);
        return this.fromJsonObj(jsonObj);
    }

    fromJsonObj(json: any): UserDatabase {
        this.tables = [];
        console.log(json);
        for (const jsonTable of json) {
            if (jsonTable['name'] && jsonTable['schema']) {
                let table: Table = this.addTable(jsonTable['name'], jsonTable['schema']);
                if (jsonTable['columns']) {
                    for (const jsonCol of jsonTable['columns']) {
                        table.addColumn(jsonCol['name'], jsonCol['type']);
                    }
                }
            }
        }
        console.log(this);
        return this;
    }

    toJson(): string {
        throw new Error('Method not implemented.');
    }

    addTable(name: string, schema: string): Table {
        let table = new Table(name, schema);
        this.tables.push(table);
        return table;
    }

}

export class Table implements ITable {

    name: string;
    schema: string;
    columns: IColumn[];

    columns_uuid: string[] = [];
    columns_text: string[] = [];
    columns_bool: string[] = [];
    columns_int: string[] = [];
    columns_numeric: string[] = [];
    columns_date: string[] = [];
    columns_datetime: string[] = [];

    constructor(name: string, schema: string) {
        this.name = name;
        this.schema = schema;
        this.columns = [];
    }

    public addColumn(name: string, type: string) {
        const col = new Column(name, type);
        this.columns.push(col);

        switch (type) {
            case 'text':
            case 'varchar':
                this.columns_text.push(name);
                break;
            case 'uuid':
                this.columns_uuid.push(name);
                break;
            case 'int':
            case 'bigint':
                this.columns_int.push(name);
                break;
            case 'numeric':
            case 'decimal':
            case 'float8':
                this.columns_numeric.push(name);
                break;
            case 'date':
                this.columns_date.push(name);
                break;
            case 'timestamp':
                this.columns_datetime.push(name);
                break;
            default:
                break;
        }
    }
}

export class Column implements IColumn{
    name: string;
    type: string;

    constructor(name: string, type: string){
        this.name = name;
        this.type = type;
    }

    public getJsType(): JsType {
        switch (this.type) {
            case 'int':
            case 'bigint':
            case 'numeric':
            case 'decimal':
            case 'float8':
                return 'number';

            case 'text':
            case 'varchar':
            case 'uuid':
                return 'string';

            case 'date':
                return 'date';

            case 'timestamp':
            case 'timestamp without time zone':
                return 'datetime';

            default: return 'string';

        }
    }
}

