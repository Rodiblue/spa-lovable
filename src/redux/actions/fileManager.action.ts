import { fileManagerService } from '../../services/index';
import { fileManagerConstants, alertConstants } from './constants.action';
import { IFile } from '../../models';
import { _t } from '../../localization';
import { alertActions } from './alert.action';
import { dataActions } from './data.action';

export const fileManagerActions = {
    loadFilesAsync,
    uploadFileAsync,
    getFileData,
    checkFileData,
    deleteFileAsync
};


function loadFilesAsync(projectId: string, showMessage: boolean = false): any {
    return async (dispatch: Function) => {
        dispatch(loadFilesRequested(projectId));

        const response = await fileManagerService.loadFilesAsync(projectId);
        if (!response.success) {
            dispatch(loadFilesFailed(response.errors));
            dispatch(alertActions.show(response.getErrorString(), alertConstants.ERROR));
        } else {
            const filesAPI = response.data;
            let files: any = [];

            filesAPI.forEach((element: any) => {
                let file = {
                    name: element.fileName,
                    isDirectory: false,
                    size: element.fileSize,
                    id: element.id,
                    dateModified: element.updated
                };
                files.push(file);
            });

            dispatch(loadFilesSuccess(files, filesAPI));
            dispatch(dataActions.getAllConnectorData(projectId, false));

            if (showMessage) {
                dispatch(alertActions.show(_t('loaded', _t('files')), alertConstants.SUCCESS));
            }
        }
    };


    function loadFilesRequested(projectId: string) {
        return { type: fileManagerConstants.LOAD_FILES_REQUEST, projectId };
    }
    function loadFilesFailed(errors: string | string[] | undefined) {
        return { type: fileManagerConstants.LOAD_FILES_FAILURE, errors };
    }
    function loadFilesSuccess(filesManager: any, filesAPI: IFile) {
        return { type: fileManagerConstants.LOAD_FILES_SUCCESS, filesManager, filesAPI };
    }
}


function uploadFileAsync(projectId: string, file: File, fileName: string) {
    return async (dispatch: Function) => {
        dispatch(uploadFileRequested(projectId, file.name));
        const response = await fileManagerService.uploadFileAsync(projectId, file, fileName);

        if (!response.success) {
            dispatch(uploadFileFailed(response.errors));
            dispatch(alertActions.show(response.getErrorString(), alertConstants.ERROR));
            throw Error('Workaround - Filemanager Component -> show error');
        } else {
            dispatch(uploadFileSuccess(response.data));
            dispatch(alertActions.show(_t('uploaded', _t('file')), alertConstants.SUCCESS));
        }
    };

    function uploadFileRequested(projectId: string, filename: string) {
        return { type: fileManagerConstants.UPLOAD_FILE_REQUEST, projectId, filename };
    }
    function uploadFileFailed(errors: string | string[] | undefined) {
        return { type: fileManagerConstants.UPLOAD_FILE_FAILURE, errors };
    }
    function uploadFileSuccess(filedata: any) {
        return { type: fileManagerConstants.UPLOAD_FILE_SUCCESS, filedata };
    }
}


function getFileData(fileId: string, rowCount: number = 0, rowsToSkip: number = 0) {
    return async (dispatch: Function) => {
        dispatch(getFileDataRequested(fileId));
        const response = await fileManagerService.getFileDataAsync(fileId, rowCount, rowsToSkip);

        if (!response.success) {
            dispatch(getFileDataFailed(response.errors));
            dispatch(alertActions.show(response.getErrorString(), alertConstants.ERROR));

        } else {
            dispatch(getFileDataSuccess(response.data));
            // dispatch(alertConstants.SUCCESS);

            // alertActions.show('File uploaded')
        }
    };


    function getFileDataRequested(fileId: string) {
        return { type: fileManagerConstants.LOAD_FILEDATA_REQUEST, fileId };
    }
    function getFileDataFailed(errors: string | string[] | undefined) {
        return { type: fileManagerConstants.LOAD_FILEDATA_FAILURE, errors };
    }
    function getFileDataSuccess(fileId: any) {
        return { type: fileManagerConstants.LOAD_FILEDATA_SUCCESS, fileId };
    }
}


function checkFileData(fileId: string) {
    return async (dispatch: Function) => {
        dispatch(checkFileDataRequested(fileId));
        const response = await fileManagerService.checkFileDataAsync(fileId);

        if (!response.success) {
            dispatch(checkFileDataFailed(response.errors));
            dispatch(alertActions.show(response.getErrorString(), alertConstants.ERROR));

        } else {
            dispatch(checkFileDataSuccess(response.data));
            dispatch(alertActions.show(_t('deleted', _t('file')), alertConstants.SUCCESS));
        }
    };

    function checkFileDataRequested(fileId: string) {
        return { type: fileManagerConstants.CHECK_FILE_REQUEST, fileId };
    }
    function checkFileDataFailed(errors: string | string[] | undefined) {
        return { type: fileManagerConstants.CHECK_FILE_FAILURE, errors };
    }
    function checkFileDataSuccess(files: any) {
        return { type: fileManagerConstants.CHECK_FILE_SUCCESS, files };
    }
}


function deleteFileAsync(fileId: string) {
    return async (dispatch: Function) => {
        dispatch(deleteFileRequested(fileId));
        const response = await fileManagerService.deleteFileAsync(fileId);

        if (!response.success) {
            dispatch(deleteFileFailed(response.errors));
            dispatch(alertActions.show(response.getErrorString(), alertConstants.ERROR));
        } else {
            dispatch(deleteFileSuccess(response.data));
            dispatch(alertActions.show(_t('deleted', _t('file')), alertConstants.SUCCESS));
        }
    };

    function deleteFileRequested(fileId: string) {
        return { type: fileManagerConstants.DELETE_FILE_REQUEST, fileId };
    }
    function deleteFileFailed(errors: string | string[] | undefined) {
        return { type: fileManagerConstants.DELETE_FILE_FAILURE, errors };
    }
    function deleteFileSuccess(filedata: any) {
        return { type: fileManagerConstants.DELETE_FILE_SUCCESS, filedata };
    }
}


