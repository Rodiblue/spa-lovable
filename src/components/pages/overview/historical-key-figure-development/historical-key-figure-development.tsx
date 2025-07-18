import React from 'react';
import styles from './historical-key-figure-development.module.scss';
import { IOverviewFunctionElement } from '../../../pages/steeringCockpit/overview/overview';
// import { ReactComponent as LampIcon } from './../../../assets/icons-categories/steering-cockpit/overview/lamp-24-icon.svg';
// import { ReactComponent as ExtendIcon } from './../../../assets/icons-categories/steering-cockpit/overview/scale-extend-24-icon.svg';
import { Chart } from 'devextreme-react';
import { ArgumentAxis, CommonSeriesSettings, Grid, Label, Series, ValueAxis } from 'devextreme-react/chart';
import { Tooltip as ChartTooltip } from 'devextreme-react/chart';
import { SelectBox } from '../components/select-box/select-box';

interface IHistoricalKeyFigureDevelopmentProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
}

interface ISupportingData {
    filtaringFamilyData: IOverviewFunctionElement[];
    filteringByCategoryData: IOverviewFunctionElement[];
    filteringYearData: Map<string, IOverviewFunctionElement[]>;
}

export const HistoricalKeyFigureDevelopment: React.FC<IHistoricalKeyFigureDevelopmentProps> = (props) => {
    const yearColors: Map<string, string> = new Map([['Current year', '#3A9FF1'], ['Last year', '#999999']]);
    const lineColors: string[] = ['#3A9FF1', '#999999', '#0ED9A9', '#0ED9A9', '#0ED9A9'];
    // STATE
    const [supportingData] = React.useState<ISupportingData>({filtaringFamilyData: [], filteringByCategoryData: [], filteringYearData: new Map()});
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');
    const [categoriesList, setCategoriesList] = React.useState<string[]>([]);
    const [chartData, setChartData] = React.useState<{architectureSources: {value: string, name: string;}[]; sharingStatisticsInfo: any[];}>({architectureSources: [], sharingStatisticsInfo: []});
    const [legendList] = React.useState<string[]>(['Current year', 'Last year']);

    const getLegendComponents = (): JSX.Element[] => {
        const legendComponents: JSX.Element[] = [];
        legendList.forEach((element: string) => {
            legendComponents.push(
                <div className={styles['legend-element']}>
                    <div className={styles['circle']}
                        style={{backgroundColor: yearColors.get(element)}}
                    />
                    <div className={styles['text']}>{element}</div>
                </div>
            )
        });
        return legendComponents;
    };

    const onSelectedCategoyChanged = (selected_element: any) => {
        setSelectedCategory(selected_element);
        // filtering data by category
        const filteringByCategoryData: IOverviewFunctionElement[] = [];
        supportingData.filtaringFamilyData.forEach((element: IOverviewFunctionElement) => {
            if (selected_element === element.category) {
                filteringByCategoryData.push(element);
            }
        });
        supportingData.filteringByCategoryData = filteringByCategoryData;
        //
        const filteringYearData: Map<string, IOverviewFunctionElement[]> = new Map();
        supportingData.filteringByCategoryData.forEach((element: IOverviewFunctionElement) => {
            if (filteringYearData.has(element.subclass)) {
                filteringYearData.get(element.subclass)?.push(element);
            }
            else {
                filteringYearData.set(element.subclass, [element]);
            }
        });
        supportingData.filteringYearData = filteringYearData;
        //
        const newChartData: {architectureSources: {value: string, name: string;}[]; sharingStatisticsInfo: any[];} = {architectureSources: [], sharingStatisticsInfo: []};
        const architectureSources: {value: string, name: string;}[] = [];
        const architectureSourcesMap: Map<string, {value: string, name: string;}> = new Map();
        supportingData.filteringYearData.forEach((elementsArray: IOverviewFunctionElement[], key: string) => {
            const name: string = key.replaceAll(' ', '');
            architectureSources.push({value: name, name: name});
            architectureSourcesMap.set(key, {value: name, name: name});
        });
        // getting legend data
        // const newLegendList: {name: string, color: string}[] = [];
        // supportingData.filteringYearData.forEach((elementsArray: IOverviewFunctionElement[], key: string) => {
        //     newLegendList.push({name: key, color: lineColors[newLegendList.length]});
        // });
        // setLegendList(newLegendList);
        //
        const monthsData: Map<string, any> = new Map();
        supportingData.filteringByCategoryData.forEach((elementTwo: IOverviewFunctionElement) => {
            if (!monthsData.has(elementTwo.value_x)) {
                monthsData.set(elementTwo.value_x, {month: elementTwo.value_x});
                architectureSources.forEach((elementThree: {value: string, name: string;}) => {
                    monthsData.get(elementTwo.value_x)[elementThree.value] = 0;
                });
            }
            monthsData.get(elementTwo.value_x)[architectureSourcesMap.get(elementTwo.subclass)!.name] = Number(elementTwo.value_y);
        });
        const sharingStatisticsInfo: any[] = [];
        const monthArray: string[] = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec'
        ];
        for (var i: number = 0; i < 12; ++i) {
            monthsData.forEach((element: any) => {
                if (element.month === monthArray[i]) {
                sharingStatisticsInfo.push(element);
                }
            });
        }
        //
        newChartData.architectureSources = architectureSources;
        newChartData.sharingStatisticsInfo = sharingStatisticsInfo;
        console.log(newChartData)

        setChartData(newChartData);
    };

    React.useEffect(() => {
        // filtering data by family
        const filtaringFamilyData: IOverviewFunctionElement[] = [];
        props.data.forEach((element: IOverviewFunctionElement) => {
            if (props.selectedFamily === element.family) {
                filtaringFamilyData.push(element);
            }
        });
        supportingData.filtaringFamilyData = filtaringFamilyData;
        // getting new categories and selected category
        const newCategoriesList: Set<string> = new Set();
        const selectedCategoryInfo: {isNewCategory: boolean; newCategory: string} = {isNewCategory: true, newCategory: selectedCategory};
        supportingData.filtaringFamilyData.forEach((element: IOverviewFunctionElement) => {
            newCategoriesList.add(element.category);
            if (selectedCategory === element.category) {
                selectedCategoryInfo.isNewCategory = false;
                selectedCategoryInfo.newCategory = selectedCategory;
            }
            if (selectedCategoryInfo.isNewCategory) {
                selectedCategoryInfo.newCategory = element.category;
            }
        });
        setCategoriesList(Array.from(newCategoriesList));
        onSelectedCategoyChanged(selectedCategoryInfo.newCategory);
    }, [props.data, props.selectedFamily]);

    return (
        <div className={styles.historicalKeyFigureDevelopment}>
            <div className={styles.header}>Historical key figure development</div>
            <div className={styles.content}>
                <div className={styles.contentContainer}>
                    {/* <div className={styles.additionalInfoRow}>
                        <div className={styles.beforePart}>
                            <LampIcon/>
                            // <span className={styles.advanceText}>This chart includes 4 data insights</span>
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
                    <div className={styles.chartContainer}>
                        <Chart
                            id={'overview-historical-key-figure-development-39091'}
                            dataSource={chartData.sharingStatisticsInfo}
                            // width="100%"
                            // height="100%"
                        >
                            <CommonSeriesSettings
                                argumentField="month"
                                type={'spline'}
                            />
                            {/* <Series
                                valueField="valueField"
                                argumentField="argumentField"
                                type="line"
                                color="#38e1b1"
                                point={{ visible: true }}
                            /> */}
                            {
                                chartData.architectureSources.map((item: {value: string; name: string;}, index: number) => <Series
                                    key={item.value}
                                    valueField={item.value}
                                    name={item.name}
                                    showInLegend={false}
                                    color={lineColors[index]}
                                />)
                            }
                            {/* <Animation
                                easing="linear"
                                duration={1500}
                            /> */}
                            <ArgumentAxis
                                visible={false}
                                tick={{ visible: false}}
                                // type={'Continuous'}
                            >
                                <Label  wordWrap="none" overlappingBehavior={'none'}/>
                                <Grid visible={false} />
                                <Label 
                                    visible={true}
                                    // customizeText={(arg: any) => arg.value}
                                    // overlappingBehavior={'stagger'}
                                />
                            </ArgumentAxis>
                            <ValueAxis
                                minorTickCount={100}
                                visible={false}
                                tick={{ visible: false }}
                                minorTick={{visible: true}}
                            >
                                <Label/>
                                <Grid visible={true}/>
                            </ValueAxis>
                            <ChartTooltip
                                enabled={true}
                                // customizeTooltip={customizeTooltip}
                            />
                        </Chart>
                    </div>
                    <div className={styles.legend}>
                        {getLegendComponents()}
                    </div>
                </div>
            </div>
        </div>
    );
};