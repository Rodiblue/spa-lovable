import React from 'react';
import styles from './infoPopup.module.scss';
import { IOverviewFunctionElement } from '../../../../../../pages/overview/overview';
import ChartOneIcon from '../../../../../../assets/overview/chart-1.svg?react';
import CustomersIcon from '../../../../../../assets/overview/customers-24-icon.svg?react';
import ChartPieIcon from '../../../../../../assets/overview/chart-pie-1.svg?react';

interface IInfoPopupProps {
    countryName: string;
    selectedCountry: string;
    countriesData: Map<string, IOverviewFunctionElement>;
}

export const InfoPopup: React.FC<IInfoPopupProps> = (props) => {
    const [countryData, setCountryData] = React.useState<{code: string; name: string; value: string;}>({code: '', name: '', value: 'No data'});

    React.useEffect(() => {
        var newCountryData: {code: string; name: string; value: string;} = {code: '', name: '', value: 'No data'};
        if (props.selectedCountry !== null) {
            newCountryData.code = props.selectedCountry.toLowerCase();
            newCountryData.name = props.countryName;
            if (props.countriesData.get(props.selectedCountry) !== undefined) {
                newCountryData.value = props.countriesData.get(props.selectedCountry)!.value_y.toFixed(0).toString();
            }
        }
        setCountryData(newCountryData);
    }, [props.selectedCountry]);

    const getDataIcon = () => {
        var icon = <></>;
        if (props.countriesData.get(props.selectedCountry) !== undefined) {
            icon = <div className={styles['type-icon-container']}><ChartOneIcon/></div>;
            if (props.countriesData.get(props.selectedCountry)!.category === 'Margin') {
                icon = <div className={styles['type-icon-container']}><ChartPieIcon/></div>;
            }
            else if (props.countriesData.get(props.selectedCountry)!.category === 'Customers') {
                icon = <div className={styles['type-icon-container']}><CustomersIcon/></div>;
            }
        }
        return icon;
    };

    return (
        <div className={styles['info-popup']}
            id={'map-info-popup-282987'}
            // style={countryData.code === '' ? {visibility: 'hidden'} : {}}
        >
            <div className={styles['content-container']}>
                <div className={styles['content']}>
                    <div className={styles['info-container']}>
                        <div className={styles['flag-container']}>
                            <img src={`https://flagcdn.com/${countryData.code}.svg`} alt='No'></img>
                        </div>
                        <div className={styles['country-info']}>
                            <div className={styles['name']}>{countryData.name}</div>
                            <div className={styles['value-container']}>
                                {getDataIcon()}
                                <div className={styles['value']}>{countryData.value}</div>
                            </div>
                        </div>
                    </div>
                    <div className={styles['arrow']}></div>
                </div>
            </div>
        </div>
    );
};