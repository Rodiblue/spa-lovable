import React from 'react';
import styles from './export-button.module.scss';
// Removed ExcelJS and jsPDF imports - using built-in browser APIs instead
import ExportExcelIcon from '../../../../../../assets/icons/export-excel-icon.svg?react';
import ExportPdfIcon from '../../../../../../assets/icons/export-pdf-icon.svg?react';

interface IExportButtonProps {
    table: any[];
    table_name: string;
    topDemonstration: boolean;
}

export const ExportButton: React.FC<IExportButtonProps> = (props) => {
    const [objUrl, setObjUrl] = React.useState<string>('');
    // REDUX

    const onExportButtonClick = (e: any) => {
        // Export as CSV using built-in browser APIs
        const dataKeys: string[] = Object.keys(props.table[0]);
        const filteredColumns = dataKeys.filter((column_name: string) => {
            return column_name !== '_uuid'
                && column_name !== 'node_id'
                && column_name !== 'attributes'
                && column_name !== 'node_cluster_category'
                && column_name !== 'node_styling_category'
                && column_name !== 'select';
        });

        // Create CSV content
        const csvContent = [
            filteredColumns.join(','), // Header row
            ...props.table.map((node_data: any) => 
                filteredColumns.map(column => 
                    `"${(node_data[column] || '').toString().replace(/"/g, '""')}"`
                ).join(',')
            )
        ].join('\n');

        // Create and download CSV file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${props.table_name || 'data'}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const onExportPdfButtonClick = (e: any) => {
        // For now, export as CSV since PDF generation requires additional libraries
        // This can be enhanced later with a proper PDF library
        console.log('PDF export not available - using CSV export instead');
        onExportButtonClick(e);
    };

    return (
        <>
            <div className={styles['export-button-container']}>
                <button className={props.topDemonstration ? `${styles['export-select-box']} ${styles['top-position']}` : `${styles['export-select-box']} ${styles['bottom-position']}`}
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
                        download="DATA.csv"
                        title="Export CSV Data"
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
                <div className={styles['blocking-glass']}
                    style={props.table.length === 0 ? {} : {visibility: 'hidden'}}
                ></div>
            </div>
        </>
    );
};