import axios from 'axios';


const extendApi = (api: any) => {


    api.uploadFile = async (projectId: string, file: File, fileName: string) => {
        const data = new FormData();
        data.append('postedFile', file, file.name);

        const config = {
            headers: { 'Content-Type': 'multipart/form-data' }
        };

        // Post the form, just make sure to set the 'Content-Type' header
        const response = await axios.post(`file/project/${projectId}/file_upload`, data, config);
        return response;
    };

    api.loadFiles = async (projectId: string) => {
        const response = await axios.get(`file/project/${projectId}/file_list`);
        return response;
    };

    api.getFileData = async (fileId: string) => {
        const response = await axios.get(`/file/${fileId}/get_data`);
        return response;
    };

    api.checkFileData = async (fileId: string) => {
        const response = await axios.get(`/file/${fileId}/check`);
        return response;
    };

    api.deleteFile = async (fileId: string) => {
        const response = await axios.delete(`file/${fileId}/delete`);
        return response;
    };

    api.downloadFile = async (fileId: string) => {
        const response = await axios.request({
            method: 'get',
            url: `file/${fileId}/download`,
            responseType: 'blob'
        });
        return response;
    };


    return api;
};

export { extendApi as extendFileManagerApi };
