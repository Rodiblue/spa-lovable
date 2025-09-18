import React from 'react';
import './tooltip.scss';

interface ITooltipProps {
  content: { label: string; value: string; }; // Structure for the content
  visible: boolean;
  position?: { top: number; left: number; };
}

const Tooltip: React.FC<ITooltipProps> = ({ content, visible, position }) => {

    if (!visible) { return null; }

    return (
        <div
            className="custom-tooltip"
            style={{ top: position?.top, left: position?.left }}
        >
            <div className="tooltip-content">
                <span className="tooltip-icon">◯</span>
                <span className="tooltip-label">{content.label}</span>
            </div>
            <hr className="tooltip-separator" />
            <div className="tooltip-content">
                <span className="tooltip-value">{content.value}</span>
            </div>
            <div className="tooltip-arrow"></div> {/* Triangle at the bottom */}
        </div>
    );
};

export default Tooltip;
