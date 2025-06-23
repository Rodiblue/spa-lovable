import React from 'react';
import styles from './export-button.module.scss';
import { Workbook } from "exceljs";
import jsPDF from 'jspdf';
import ModeOnGraph from '../../../../../../discover-page-components/graphs/modeOnGraph';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../redux/reducers';
import { IGraphEntityInfo } from '../../../../../../discover-page-components/graphs/parentGraph';
import { ReactComponent as ExportExcelIcon } from './../../../../../../../assets/icons-categories/default-icons/export-excel-icon.svg';
import { ReactComponent as ExportPdfIcon } from './../../../../../../../assets/icons-categories/default-icons/export-pdf-icon.svg';

interface IExportButtonProps {

}

export const ExportButton: React.FC<IExportButtonProps> = (props) => {
    const [objUrl, setObjUrl] = React.useState<string>('');
    // REDUX
    const mode_on_graph: ModeOnGraph | undefined = useSelector((state: RootState) => state.discoverGraphs.mode_on_graph);

    const onExportButtonClick = async (e: any) => {
        const wb = new Workbook()
        wb.title = 'DATA - ' + Date.now().toLocaleString()

        let column_names: {header: string; key: string;}[] = [];

        mode_on_graph?.getGraphNodesInfoByEntities().forEach((data: IGraphEntityInfo, entity_name: string) => {
            const sheet = wb.addWorksheet(entity_name);
            data.column_names.forEach((column_name: string) => {
                if (column_name !== '_uuid'
                    && column_name !== 'node_id'
                    && column_name !== 'attributes'
                    && column_name !== 'node_cluster_category'
                    && column_name !== 'node_styling_category'
                    && column_name !== 'select'
                    && !column_name.endsWith('_id')
                ) {
                    column_names.push({header: column_name, key: column_name});
                } 
            });
            sheet.columns = column_names;
            data.selected_nodes_table.forEach((node_data: any) => {
                const row_data: string[] = [];
                column_names.forEach((column_data: {header: string; key: string;}) => {
                    row_data.push(node_data[column_data.header]);
                });
                sheet.addRow(row_data);
            });
            column_names = [];
        });
        const bytes = await wb.xlsx.writeBuffer()
        const data = new Blob([bytes],
            { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }
        )
        setObjUrl(URL.createObjectURL(data));
    };

    const onExportPdfButtonClick = (e: any) => {
        const pdfSize: string = 'a0';
        const doc = new jsPDF('l', 'pt', pdfSize);

        mode_on_graph?.getGraphNodesInfoByEntities().forEach((data: IGraphEntityInfo, entity_name: string) => {
            const column_names: {name: string; prompt: string; align: "left" | "center" | "right"; padding: number; width: number;}[] = [];
            data.column_names.forEach((column_name: string) => {
                if (column_name !== '_uuid'
                    && column_name !== 'node_id'
                    && column_name !== 'attributes'
                    && column_name !== 'node_cluster_category'
                    && column_name !== 'node_styling_category'
                    && column_name !== 'select'
                    && column_name !== 'node_label'
                    // && !column_name.endsWith('_id')
                ) {
                    column_names.push({name: column_name, prompt: column_name, align: 'center', padding: 10, width: 200});
                } 
            });
            const table_data: {[key: string]: string;}[] = [];
            data.selected_nodes_table.forEach((node_data: any) => {
                const row_data: {[key: string]: string;} = {};
                column_names.forEach((column_data: {name: string; prompt: string; align: "left" | "center" | "right"; padding: number; width: number;}) => {
                    let value: string = '';
                    if (node_data[column_data.name] !== null && node_data[column_data.name] !== undefined) {
                        value = node_data[column_data.name].toString();
                    }
                    else {
                        value = '';
                    }
                    row_data[column_data.name] = value;
                });
                table_data.push(row_data);
            });
            if (table_data.length !== 0) {
                doc.table(20, 20, table_data, column_names, {margins: 20});
                doc.addPage(pdfSize, 'l');
            }
        });

        doc.save('table.pdf');

        // export interface CellConfig {
        //     name: string;
        //     prompt: string;
        //     align: "left" | "center" | "right";
        //     padding: number;
        //     width: number;
        //   }
    };

    return (
        <>
            <div className={styles['export-button-container']}>
                <button className={styles['export-select-box']}
                    // onClick={onRefreshButtonClick}
                    title="Export Data"
                >
                    <div className={styles['open-close-button']}
                        onClick={onExportButtonClick}
                    >
                        <div className='dx-icon-export'></div>
                        <button className={styles['close-button']}></button>
                    </div>
                    <a className={styles['export-exel-button']}
                        href={objUrl}
                        download="DATA.xlsx"
                        title="Export Excel Data"
                    >
                        <ExportExcelIcon/>
                        {/* <div className='dx-icon-exportxlsx'></div> */}
                    </a>
                    <div className={styles['export-pdf-button']}>
                        <ExportPdfIcon/>
                        {/* <div className='dx-icon-exportpdf'></div> */}
                        <input className={styles['blocking-glass']}
                            onMouseDown={onExportPdfButtonClick}
                            title="Export PDF Data"
                        />
                    </div>
                </button>
            </div>
        </>
    );
};