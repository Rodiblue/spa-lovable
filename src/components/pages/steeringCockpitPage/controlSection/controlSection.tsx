import React from 'react';
import styles from './controlSection.module.scss';
import { KpiCards } from '../kpiCards/kpiCards';

interface IControlPanelProps {
}

// interface IControlSectionDataElement {

// }

export const ControlSection: React.FC<IControlPanelProps> = () => {
    // STATE
    // const [data, setData] = React.useState<Map<string, IControlSectionDataElement[]>>(new Map());

    return (
        <div className={styles['control-panel']}>
            <KpiCards
                data={[{categoryName: 'Revenue', value: 100000000, trendValue: 0.15},
                    {categoryName: 'Margin', value: 0.45, trendValue: 0.03},
                    {categoryName: 'Quantity', value: 2000000, trendValue: -0.06},
                    {categoryName: 'Market share', value: 0.32, trendValue: -0.09},
                ]}
            />
        </div>
    );
};