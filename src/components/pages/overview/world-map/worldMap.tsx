import React from 'react';
import styles from './worldMap.module.scss';
// import { ReactComponent as LampIcon } from './../../../assets/icons-categories/steering-cockpit/overview/lamp-24-icon.svg';
// import { ReactComponent as ExtendIcon } from './../../../assets/icons-categories/steering-cockpit/overview/scale-extend-24-icon.svg';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
// import MapData from "./GeoChart.world.geo.json";
import CustomMapData from "./custom-2.geo.json";
import { SelectBox } from '../select-box/selectBox';
import GeoChart from './components/geo-chart/geoChart';

interface IWorldMapProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
}

interface ISupportingData {
    filteringDataByFamily: IOverviewFunctionElement[];
}

export const WorldMap: React.FC<IWorldMapProps> = (props) => {
    // STATE
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');
    const [categoriesList, setCategoriesList] = React.useState<string[]>([]);
    const [supportingData] = React.useState<ISupportingData>({filteringDataByFamily: []});
    // const [mapData, setMapData] = React.useState<IOverviewFunctionElement[]>([]); // delete in future
    const [countriesData, setCountriesData] = React.useState<Map<string, IOverviewFunctionElement>>(new Map());

    const onSelectedCategoyChanged = (selected_element: any) => {
        setSelectedCategory(selected_element);
        const newMapData: IOverviewFunctionElement[] = [];
        supportingData.filteringDataByFamily.forEach((element: IOverviewFunctionElement) => {
            if (selected_element === element.category) {
                newMapData.push(element);
            }
        });
        const newCountriesData: Map<string, IOverviewFunctionElement> = new Map();
        newMapData.forEach((element: IOverviewFunctionElement) => {
            newCountriesData.set(element.value_x, element);
        });
        setCountriesData(newCountriesData);
        // setMapData(newMapData);
    };

    React.useEffect(() => {
        const newCategoriesList: Set<string> = new Set();
        var newSelectedCategory: string = '';
        props.data.forEach((element: IOverviewFunctionElement) => {
            newCategoriesList.add(element.category);
            newSelectedCategory = element.category;
        });
        setCategoriesList(Array.from(newCategoriesList));
        if (selectedCategory !== '') {
            if (newCategoriesList.has(selectedCategory)) {
                newSelectedCategory = selectedCategory;
            }
        }
        const filteringDataByFamily: IOverviewFunctionElement[] = [];
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (element.family === props.selectedFamily) {
                filteringDataByFamily.push(element);
            }
        });
        supportingData.filteringDataByFamily = filteringDataByFamily;
        onSelectedCategoyChanged(newSelectedCategory);
    }, [props.data, props.selectedFamily]);
    
    return (
        <div className={styles['world-map']}>
            <div className={styles['header']}>World map</div>
            <div className={styles['content']}>
                <div className={styles['content-container']}>
                    {/* <div className={styles['additional-info-row']}>
                        <div className={styles['before-part']}>
                            <LampIcon/>
                            // <span className={styles['advance-text']}>This chart includes 6 data insights</span>
                        </div>
                        <div className={styles['after-part']}>
                            // <button className={styles['extend-button']}>
                            //     <ExtendIcon/>
                            // </button>
                        </div>
                    </div> */}
                    <div className={styles['filtering-row']}>
                        <div className={styles['family-name']}>{props.selectedFamily === 'Total' ? <></> : <><span>Product family:</span> {props.selectedFamily}</>}</div>
                        <SelectBox
                            data={categoriesList}
                            selectedElement={selectedCategory}
                            onSelectionChanged={onSelectedCategoyChanged}
                        />
                    </div>
                    <div className={styles['map-container']}>
                        <GeoChart
                            data={CustomMapData}
                            countriesData={countriesData}
                        />
                        {/* In Progress... */}
                    </div>
                </div>
            </div>
        </div>
    );
};