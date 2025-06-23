export interface IConnectorType {
    id: number;
    typeNameKey: string;
    connectorTypeCategoryId: number;
    dataConnectors: IDataConnector[];
    getConnectors: Function;
}
export interface IConnectorTypeCategory {
    id: number;
    TypeCategoryKey: string;
    IsActive: Boolean | undefined;
    SortId: number;
}
export interface IDataConnector {
    id: string;
    connectorName: string;
    connectorTypeId: number;
    dataSources: IDataSource[] | [];

}
export interface IDataSource {
    id: string;
    dataSourceName: string;
    columns: IColumnInfo[];
    type: string;
}
export interface IColumnInfo {
    col_name: string; // name in data sourc
    col_type: string; // human readable type
    db_col_name: string; // -> name in db set by server
    db_col_type: string; // sql data type
}
export interface IConnectorData {
    id: number;
    TypeCategoryKey: string;
    IsActive: boolean;
    SortId: number;
    connectorTypes: IConnectorType[];
}
export default class ConnectorData {
    id: number;
    TypeCategoryKey: string;
    IsActive: Boolean | undefined;
    SortId: number;
    connectorTypes: IConnectorType[];


    constructor(id: number, typeCategoryKey: string, isActive: Boolean, sortId: number, connectorTypes: IConnectorType[]) {
        this.id = id;
        this.TypeCategoryKey = typeCategoryKey;
        this.IsActive = isActive;
        this.SortId = sortId;
        this.connectorTypes = [];
        if (connectorTypes) {
            for (const conTp of connectorTypes) {
                let c = new ConnectorType(conTp.id, conTp.typeNameKey, conTp.connectorTypeCategoryId, conTp.dataConnectors);
                this.connectorTypes.push(c);
            }
        }
    }

}

export class ConnectorType implements IConnectorType {
    id: number;
    typeNameKey: string;
    connectorTypeCategoryId: number;
    dataConnectors: IDataConnector[];

    constructor(id: number, typeNameKey: string, connectorTypeCategoryId: number, dataConnectors: IDataConnector[]) {
        this.id = id;
        this.typeNameKey = typeNameKey;
        this.connectorTypeCategoryId = connectorTypeCategoryId;
        this.dataConnectors = [];
        if (dataConnectors !== null) {
            for (const dataConnector of dataConnectors) {
                let dC = new DataConnector(dataConnector.id, dataConnector.connectorName, dataConnector.connectorTypeId, dataConnector.dataSources);
                this.dataConnectors.push(dC);
            }
        }
    }

    getConnectors() {
        return this.dataConnectors;
    }

}

export class DataConnector implements IDataConnector {
    id: string;
    connectorName: string;
    connectorTypeId: number;
    dataSources: IDataSource[];

    constructor(id: string, connectorName: string, connectorTypeId: number, dataSources?: IDataSource[]) {
        this.id = id;
        this.connectorName = connectorName;
        this.connectorTypeId = connectorTypeId;
        this.dataSources = [];
        if (dataSources) {
            for (const dataSource of dataSources) {
                let dS = new DataSource(dataSource.id, dataSource.dataSourceName, dataSource.columns);
                this.dataSources.push(dS);
            }
        }
    }
}

export class DataSource implements IDataSource {
    id: string;
    dataSourceName: string;
    columns: IColumnInfo[];
    type: string;

    constructor(id: string, dataSourceName: string, columns: IColumnInfo[]) {
        this.id = id;
        this.dataSourceName = dataSourceName;
        this.columns = [];
        if (columns) {
            for (const col of columns) {
                let c = {
                    col_name: col.col_name,
                    col_type: col.col_type,
                    db_col_name: col.db_col_name,
                    db_col_type: col.db_col_type
                };
                this.columns.push(c);
            }
        }
        this.type = 'file';
    }
}

export class ConnectorTypeCategory implements IConnectorTypeCategory {
    id: number;
    TypeCategoryKey: string;
    IsActive: Boolean | undefined;
    SortId: number;

    constructor(id: number, typeCategoryKey: string, isActive: Boolean, sortId: number) {
        this.id = id;
        this.TypeCategoryKey = typeCategoryKey;
        this.IsActive = isActive;
        this.SortId = sortId;
    }
}

