import React from 'react';
import styles from './world-map.module.scss';
// import { ReactComponent as LampIcon } from './../../../assets/icons-categories/steering-cockpit/overview/lamp-24-icon.svg';
// import { ReactComponent as ExtendIcon } from './../../../assets/icons-categories/steering-cockpit/overview/scale-extend-24-icon.svg';
import { IOverviewFunctionElement } from '../../../pages/steeringCockpit/overview/overview';
// import MapData from "./GeoChart.world.geo.json";
import CustomMapData from "./custom-2.geo.json";
import { SelectBox } from '../components/select-box/select-box';
import { GeoChart } from './components/geo-chart/GeoChart';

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
        <div className={styles.worldMap}>
            <div className={styles.header}>World map</div>
            <div className={styles.content}>
                <div className={styles.contentContainer}>
                    {/* <div className={styles.additionalInfoRow}>
                        <div className={styles.beforePart}>
                            <LampIcon/>
                            // <span className={styles.advanceText}>This chart includes 6 data insights</span>
                        </div>
                        <div className={styles.afterPart}>
                            // <button className={styles.extendButton}>
                            //     <ExtendIcon/>
                            // </button>
                        </div>
                    </div> */}
                    <div className={styles.filteringRow}>
                        <div className={styles.familyName}>{props.selectedFamily === 'Total' ? <></> : <><span>Product family:</span> {props.selectedFamily}</>}</div>
                        <SelectBox
                            data={categoriesList}
                            selectedElement={selectedCategory}
                            onSelectionChanged={onSelectedCategoyChanged}
                        />
                    </div>
                    <div className={styles.mapContainer}>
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