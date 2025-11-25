import React from 'react';
import styles from './toolsPanel.module.scss';
import { MynrButton } from '../../../templates/mynrButton/mynrButton';
import SeeRelationsIcon from './../../../../assets/icons/TreeStructure.svg?react';
import { EProductOverviewContentType, IProductOverviewState } from '../../../../redux/reducers/productOverview.reducer';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/reducers';
import PlusIcon from './../../../../assets/icons/plus-icon.svg?react';
import { _t } from '../../../../localization';
import { AddElementsInDecisionPoolPopup } from '../../../../pages/productOverview/components/addElementsInDecisionPoolPopup/addElementsInDecisionPoolPopup';
import { IDecisionPoolState } from '../../../../redux/reducers/decisionPool.reducer';

interface IToolsPanelProps {
    onSeeRelationsClick?: () => void;
    // onAddToDecisionPool?: () => void;
};

export const ToolPanel: React.FC<IToolsPanelProps> = (props) => {
    // REDUX
    const selectedElements: {productOverview: any[]; productOverviewFamily: any[];} = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).selectedElements);
    const contentType: EProductOverviewContentType = useSelector((state: RootState) => (state.productOverview as IProductOverviewState).contentType);
    const isDataUpdating: boolean = useSelector((state: RootState) => (state.decisionPool as IDecisionPoolState).isDataUpdating);
    // STATE
    const [isAddElementsInDecisionPoolPopupVisible, setIsAddElementsInDecisionPoolPopupVisible] = React.useState<boolean>(false);

    // const handleSeeRelationsClick = (e: any) => {
    //     e.stopPropagation();
    //     e.preventDefault();
    //     props.onSeeRelationsClick?.();
    // };

    // const handleAddToDecisionPoolClick = (e: any) => {
    //     e.stopPropagation();
    //     e.preventDefault();
    //     // onAddToDecisionPool?.();
    // };

    const onAddToDecisionPool = () => {
        if (!isDataUpdating) {
            setIsAddElementsInDecisionPoolPopupVisible((state) => !state);
        }
    };

    // Draggable logic
    const containerRef = React.useRef<HTMLDivElement | null>(null);
    const draggingRef = React.useRef(false);
    const pointerIdRef = React.useRef<number | null>(null);
    const startRef = React.useRef({ x: 0, y: 0 });
    const originRef = React.useRef({ x: 0, y: 0 });
    const [translate, setTranslate] = React.useState({ x: 0, y: 0 });

    React.useEffect(() => {
        return () => {
            // cleanup if component unmounts while dragging
            draggingRef.current = false;
            pointerIdRef.current = null;
        };
    }, []);

    const onPointerDown = (e: any) => {
        if (e.target.id !== 'tools-panel-32001915000') return;
        // only left button
        if (e.button !== 0) return;
        const el = containerRef.current;
        if (!el) return;
        draggingRef.current = true;
        pointerIdRef.current = e.pointerId;
        startRef.current = { x: e.clientX, y: e.clientY };
        originRef.current = { x: translate.x, y: translate.y };
        // capture pointer on the element so we continue receiving events
        try { el.setPointerCapture(e.pointerId); } catch {}
        // prevent text selection
        (document.body.style as any).userSelect = 'none';
    };

    const onPointerMoveWindow = (ev: PointerEvent) => {
        if (!draggingRef.current) return;
        const pid = pointerIdRef.current;
        if (pid === null || ev.pointerId !== pid) return;
        const dx = ev.clientX - startRef.current.x;
        const dy = ev.clientY - startRef.current.y;
        setTranslate({ x: originRef.current.x + dx, y: originRef.current.y + dy });
    };

    const onPointerUpWindow = (ev: PointerEvent) => {
        const pid = pointerIdRef.current;
        if (pid === null || ev.pointerId !== pid) return;
        draggingRef.current = false;
        pointerIdRef.current = null;
        try { containerRef.current?.releasePointerCapture(ev.pointerId); } catch {}
        (document.body.style as any).userSelect = '';
    };

    React.useEffect(() => {
        // attach window-level listeners so drag continues even if pointer leaves element
        window.addEventListener('pointermove', onPointerMoveWindow);
        window.addEventListener('pointerup', onPointerUpWindow);
        window.addEventListener('pointercancel', onPointerUpWindow);
        return () => {
            window.removeEventListener('pointermove', onPointerMoveWindow);
            window.removeEventListener('pointerup', onPointerUpWindow);
            window.removeEventListener('pointercancel', onPointerUpWindow);
        };
    }, []);

    const containerStyle: React.CSSProperties = {
        transform: `translate(${translate.x}px, ${translate.y}px)`,
        touchAction: 'none', // improve pointer dragging behavior on touch
        cursor: draggingRef.current ? 'grabbing' : 'grab'
    };

    return (
        <div
            ref={containerRef}
            className={styles['tools-panel']}
            onPointerDown={onPointerDown}
            style={containerStyle}
        >
            <div className={styles['tools-panel-border']}>
                <div className={styles['content']}
                    id={'tools-panel-32001915000'}
                >
                    <div className={styles['selected-elements-amount']}>{selectedElements[contentType].length} selected</div>
                    <div className={styles['button-wrap']}>
                        <MynrButton
                            text='See Relations'
                            buttonStyle='secondary'
                            buttonColor='primary-color'
                            onClick={props.onSeeRelationsClick}
                            iconPainting='fill-icon'
                            icon={<SeeRelationsIcon/>}
                            buttonSize='XS'
                        />
                    </div>
                    <div className={styles['button-wrap']}>
                        <MynrButton
                            text='Add to Decision Pool'
                            buttonStyle='secondary'
                            buttonColor='primary-color'
                            onClick={onAddToDecisionPool}
                            icon={<PlusIcon/>}
                            buttonSize='XS'
                        />
                    </div>
                </div>
                <AddElementsInDecisionPoolPopup
                    isVisible={isAddElementsInDecisionPoolPopupVisible}
                    onChangeVisibility={setIsAddElementsInDecisionPoolPopupVisible}
                />
            </div>
        </div>
    );
};