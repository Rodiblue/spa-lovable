import { IWorkspace } from './workspace';

export default interface IFile {
    id: string;
    fileName: string;
    desciption: string;
    ownerUserId: string;
    fileNameLocation: string;
    contentType: string;
    fileSize: number;
    fileStatus: number;
    errorDescription: string;
    projectId: string;
    created: string;
    updated: string;
    dateModified: string;
    workspaces: IWorkspace[];
    columnData: IColumnData;
}


export interface IColumnData {
    columns: string[];
    columns_info: IColumnInfo[];
}


export interface IColumnInfo {
    col_name: string; // name in data sourc
    col_type: string; // human readable type
    db_col_name: string; // -> name in db set by server
    db_col_type: string; // sql data type

}

