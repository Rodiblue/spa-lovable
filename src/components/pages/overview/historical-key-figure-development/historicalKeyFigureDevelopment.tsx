import React from 'react';
import styles from './historicalKeyFigureDevelopment.module.scss';
import { IOverviewFunctionElement } from '../../../../pages/overview/overview';
import { Chart } from 'devextreme-react';
import { ArgumentAxis, CommonSeriesSettings, Grid, Label, Series, ValueAxis } from 'devextreme-react/chart';
import { Tooltip as ChartTooltip } from 'devextreme-react/chart';
import { SelectBox } from '../select-box/selectBox';

interface IHistoricalKeyFigureDevelopmentProps {
    data: IOverviewFunctionElement[];
    selectedFamily: string;
}

const yearColors: Map<string, string> = new Map([['Current year', '#3A9FF1'], ['Last year', '#999999']]);
// const lineColors: string[] = ['#3A9FF1', '#999999', '#0ED9A9', '#0ED9A9', '#0ED9A9'];
const legendList: string[] = ['Current year', 'Last year'];
const monthArray: string[] = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const HistoricalKeyFigureDevelopment: React.FC<IHistoricalKeyFigureDevelopmentProps> = (props) => {
    // Filter data by selected family
    const filteringFamilyData = React.useMemo(() => {
        console.log(props.data.filter((element) => props.selectedFamily === element.family));
        return props.data.filter((element) => props.selectedFamily === element.family);
    }, [props.data, props.selectedFamily]);

    // Get unique categories from filtered family data
    const categoriesList = React.useMemo(() => {
        return Array.from(new Set(filteringFamilyData.map((el) => el.category)));
    }, [filteringFamilyData]);

    // State for selected category
    const [selectedCategory, setSelectedCategory] = React.useState<string>('');

    // Ensure selectedCategory is always valid
    React.useEffect(() => {
        if (categoriesList.length === 0) {
            setSelectedCategory('');
        } else if (!categoriesList.includes(selectedCategory)) {
            setSelectedCategory(categoriesList[0]);
        }
    }, [categoriesList, selectedCategory]);

    // Filter data by selected category
    const filteringByCategoryData = React.useMemo(() => {
        return filteringFamilyData.filter((el) => el.category === selectedCategory);
    }, [filteringFamilyData, selectedCategory]);

    // Group data by subclass (year)
    const filteringYearData = React.useMemo(() => {
        const map = new Map<string, IOverviewFunctionElement[]>();
        filteringByCategoryData.forEach((el) => {
            if (!map.has(el.subclass)) {
                map.set(el.subclass, []);
            }
            map.get(el.subclass)!.push(el);
        });
        return map;
    }, [filteringByCategoryData]);

    // Prepare chart data
    const chartData = React.useMemo(() => {
        // Architecture sources (lines in the chart)
        const architectureSources: { value: string; name: string }[] = [];
        const architectureSourcesMap: Map<string, { value: string; name: string }> = new Map();
        filteringYearData.forEach((_, key) => {
            const name: string = key// .replaceAll(' ', '');
            const obj = { value: name, name };
            architectureSources.push(obj);
            architectureSourcesMap.set(key, obj);
        });

        // Prepare months data
        const monthsData: Map<string, any> = new Map();
        filteringByCategoryData.forEach((el) => {
            if (!monthsData.has(el.value_x)) {
                const monthObj: any = { month: el.value_x };
                architectureSources.forEach((src) => {
                    monthObj[src.value] = 0;
                });
                monthsData.set(el.value_x, monthObj);
            }
            const src = architectureSourcesMap.get(el.subclass);
            if (src) {
                monthsData.get(el.value_x)[src.name] = Number(el.value_y);
            }
        });

        // Order months as per monthArray
        const sharingStatisticsInfo: any[] = [];
        monthArray.forEach((month) => {
            if (monthsData.has(month)) {
                sharingStatisticsInfo.push(monthsData.get(month));
            }
        });

        return {
            architectureSources,
            sharingStatisticsInfo,
        };
    }, [filteringYearData, filteringByCategoryData]);

    // Handle category selection
    const onSelectedCategoryChanged = React.useCallback((selected_element: string) => {
        setSelectedCategory(selected_element);
    }, []);

    // Render legend
    const getLegendComponents = () =>
        legendList.map((element) => (
            <div className={styles['legend-element']} key={element}>
                <div className={styles['circle']} style={{ backgroundColor: yearColors.get(element) }} />
                <div className={styles['text']}>{element}</div>
            </div>
        ));

    return (
        <div className={styles['historical-key-figure-development']}>
            <div className={styles['header']}>Historical key figure development</div>
            <div className={styles['content']}>
                <div className={styles['content-container']}>
                    <div className={styles['filtering-row']}>
                        <div className={styles['family-name']}>
                            {props.selectedFamily === 'Total' ? null : (
                                <>
                                    <span>Product family:</span> {props.selectedFamily}
                                </>
                            )}
                        </div>
                        <SelectBox
                            data={categoriesList}
                            selectedElement={selectedCategory}
                            onSelectionChanged={onSelectedCategoryChanged}
                        />
                    </div>
                    <div className={styles['chart-container']}>
                        <Chart
                            id={'overview-historical-key-figure-development-39091'}
                            dataSource={chartData.sharingStatisticsInfo}
                        >
                            <CommonSeriesSettings argumentField="month" type={'spline'} />
                            {chartData.architectureSources.map((item) => (
                                <Series
                                    key={item.value}
                                    valueField={item.value}
                                    name={item.name}
                                    showInLegend={false}
                                    color={yearColors.get(item.name)}
                                />
                            ))}
                            <ArgumentAxis visible={false} tick={{ visible: false }}>
                                <Label wordWrap="none" overlappingBehavior={'none'} />
                                <Grid visible={false} />
                                <Label visible={true} />
                            </ArgumentAxis>
                            <ValueAxis minorTickCount={100} visible={false} tick={{ visible: false }} minorTick={{ visible: true }}>
                                <Label />
                                <Grid visible={true} />
                            </ValueAxis>
                            <ChartTooltip enabled={true} />
                        </Chart>
                    </div>
                    <div className={styles['legend']}>{getLegendComponents()}</div>
                </div>
            </div>
        </div>
    );
};