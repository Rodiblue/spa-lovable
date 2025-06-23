import React from 'react';

interface IEditModeControllerProps {

}

export const EditModeController: React.FC<IEditModeControllerProps> = (props) => {
    const edit_elements_id: Set<string> = new Set(
        [  
            'legend-panel',
            'legend-panel-edit-mode',
            'tools-bar-panel',
            'tools-bar-panel-edit-mode',
            'graph-canvas',
            'control-panel-dividing-line',
            'page-content',
            'control-panel',
        ]
    );
    // STATE
    const [data] = React.useState<{
        on_down_e: any,
        selected_element_id: string,
        left: number,
        top: number,
        clientX: number,
        clientY: number,
        offsetWidth: number,
    }>({on_down_e: undefined, selected_element_id: '', left: 0, top: 0, clientX: 0, clientY: 0, offsetWidth: 0,});

    // const updateLegendPosition = (e: any) => {

    // };

    const updateToolsBarPanelPosition = (e: any) => {
        const tools_bar_panel: HTMLElement = document.getElementById('tools-bar-panel')!;
        const graph_canvas: HTMLElement = document.getElementById('graph-canvas')!;
        const dx = e.clientX - data.clientX;
        if (data.left + dx >= 0 && data.left + dx + tools_bar_panel.offsetWidth <= graph_canvas.offsetWidth) {
            tools_bar_panel.style.left = `${data.left + dx}px`;
        }
        else {
            if (data.left + dx < 0) {
                tools_bar_panel.style.left = `0px`;
            }
            else {
                tools_bar_panel.style.left = `${graph_canvas.offsetWidth - tools_bar_panel.offsetWidth}px`;
            }
        }
        const dy = e.clientY - data.clientY;
        if (data.top + dy >= 0 && data.top + dy + tools_bar_panel.offsetHeight <= graph_canvas.offsetHeight) {
            tools_bar_panel.style.top = `${data.top + dy}px`;
        }
        else {
            if (data.top + dy < 0) {
                tools_bar_panel.style.top = `0px`;
            }
            else {
                tools_bar_panel.style.top = `${graph_canvas.offsetHeight - tools_bar_panel.offsetHeight}px`;
            }
        }
    };

    const updateControlPanelWidth = (e: any) => {
        const control_panel: HTMLElement = document.getElementById('control-panel')!;
        const page_content: HTMLElement = document.getElementById('page-content')!;
        const dx = e.clientX - data.clientX;
        if (data.offsetWidth - dx >= 550 && data.offsetWidth - dx <= page_content.offsetWidth) {
            control_panel.style.width = `${data.offsetWidth - dx}px`;
        }
        else {
            if (data.offsetWidth - dx < 550) {
                control_panel.style.width = '550px';
            }
            else {
                control_panel.style.width = `${page_content.offsetWidth}px`;
            }
        }
    };

    const updateLegendPanelPosition = (e: any) => {
        console.log('WORK')
        const legend_panel: HTMLElement = document.getElementById('legend-panel')!;
        const graph_canvas: HTMLElement = document.getElementById('graph-canvas')!;
        const dx = e.clientX - data.clientX;
        if (data.left + dx >= 0 && data.left + dx + legend_panel.offsetWidth <= graph_canvas.offsetWidth) {
            legend_panel.style.left = `${data.left + dx}px`;
        }
        else {
            if (data.left + dx < 0) {
                legend_panel.style.left = `0px`;
            }
            else {
                legend_panel.style.left = `${graph_canvas.offsetWidth - legend_panel.offsetWidth}px`;
            }
        }
        const dy = e.clientY - data.clientY;
        if (data.top + dy >= 0 && data.top + dy + legend_panel.offsetHeight <= graph_canvas.offsetHeight) {
            legend_panel.style.top = `${data.top + dy}px`;
        }
        else {
            if (data.top + dy < 0) {
                legend_panel.style.top = `0px`;
            }
            else {
                legend_panel.style.top = `${graph_canvas.offsetHeight - legend_panel.offsetHeight}px`;
            }
        }
    };

    const mouseDownHandler = ( e: any ) => {
        if (e.which === 1) {
            // if (e.target.id === 'tools-bar-panel-edit-mode') {
            //     console.log(e);
            // }
            if (edit_elements_id.has(e.target.id)) {
                data.selected_element_id = e.target.id;
                data.on_down_e = e;
                data.left = e.target.offsetParent.offsetLeft;
                data.top = e.target.offsetParent.offsetTop;
                data.clientX = e.clientX;
                data.clientY = e.clientY;
                data.offsetWidth = e.target.offsetParent.offsetWidth;
                console.log(data);
            }
        }
    };

    const mouseMoveHandler = ( e: any ) => {
        switch (data.selected_element_id) {
            case 'legend-panel-edit-mode':
                updateLegendPanelPosition(e);
                break;
            case 'tools-bar-panel-edit-mode':
                updateToolsBarPanelPosition(e);
                break;
            case 'control-panel-dividing-line':
                updateControlPanelWidth(e);
                break;
            default:
                null;
        }
    };

    const mouseUpHandler = () => {
        data.selected_element_id = '';
    };

    React.useEffect(() => {
        document.addEventListener("mousedown", mouseDownHandler);
        document.addEventListener("mousemove", mouseMoveHandler);
        document.addEventListener("mouseup", mouseUpHandler);
        return () => {
            document.removeEventListener("mousedown", mouseDownHandler);
            document.removeEventListener("mousemove", mouseMoveHandler);
            document.removeEventListener("mouseup", mouseUpHandler);
        };
    }, []);

    return (
        <>
        </>
    );
};