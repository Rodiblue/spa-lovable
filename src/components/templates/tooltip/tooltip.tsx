import React, { useMemo } from 'react';
import './tooltip.scss';

interface ITooltipProps {
  content: { label: string; value: string; }; // Structure for the content
  visible: boolean;
  position?: { top: number; left: number; };
}

const Tooltip: React.FC<ITooltipProps> = ({ content, visible, position }) => {
    // Parse value string like "71,513 (1.33%)" or "71513 (1.33%)" to extract absolute value and percentage
    const parsedValues = useMemo(() => {
        // Try to match format with parentheses: "number (percentage%)"
        const match = content.value.match(/^([\d,]+)\s*\(([\d.]+)%\)$/);
        if (match) {
            // Format absolute value with commas if it doesn't have them
            let absoluteValue = match[1].replace(/,/g, ''); // Remove existing commas
            const numValue = parseInt(absoluteValue, 10);
            if (!isNaN(numValue)) {
                absoluteValue = numValue.toLocaleString('en-US');
            }
            return {
                absolute: absoluteValue,
                percentage: match[2]
            };
        }
        // Fallback if format doesn't match - try to extract just numbers
        const numberMatch = content.value.match(/(\d+(?:,\d+)*)/);
        if (numberMatch) {
            return {
                absolute: numberMatch[1],
                percentage: ''
            };
        }
        // Final fallback
        return {
            absolute: content.value,
            percentage: ''
        };
    }, [content.value]);

    if (!visible) { return null; }

    return (
        <div
            className="custom-tooltip h7 font-bold"
            style={{ top: position?.top, left: position?.left }}
        >
            <div className="tooltip-header">
                <div className="tooltip-icon-circle"></div>
                <span className="tooltip-label">{content.label}</span>
            </div>
            <div className="tooltip-rows">
                {parsedValues.percentage && (
                    <div className="tooltip-row">
                        <span className="tooltip-row-label h8 font-medium">%</span>
                        <span className="tooltip-row-value">{parsedValues.percentage}%</span>
                    </div>
                )}
                <div className="tooltip-row">
                    <span className="tooltip-row-label h8 font-medium">#</span>
                    <span className="tooltip-row-value">{parsedValues.absolute}</span>
                </div>
            </div>
        </div>
    );
};

export default Tooltip;
