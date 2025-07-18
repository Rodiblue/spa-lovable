import React from 'react';
// import useResizeObserver from "./useResizeObserver";
// import d3 from "d3";
// import { ReactComponent as MapLocationIcon } from './../../../../../assets/icons-categories/steering-cockpit/overview/map-location-icon.svg';
// import { ReactComponent as ZoomMinusIcon } from './../../../../../assets/icons-categories/steering-cockpit/overview/zoom-minus-icon.svg';
// import { ReactComponent as ZoomPlusIcon } from './../../../../../assets/icons-categories/steering-cockpit/overview/zoom-plus-icon.svg';
import { InfoPopup } from './../infoPopup/infoPopup';
import { IOverviewFunctionElement } from '../../../../../pages/steeringCockpit/overview/overview';

interface IGeoChartProps {
    data: any;
    countriesData: Map<string, IOverviewFunctionElement>;
}

export const GeoChart: React.FC<IGeoChartProps> = (props) => {
    // var svgRef: any = React.useRef(null);
    // var wrapperRef: any = React.useRef(null);
    // const dimensions = useResizeObserver(wrapperRef);
    // const [selectedCountry, setSelectedCountry] = React.useState<any>(null);
    // const property: string = "pop_est";

    // // will be called initially and on every data change
    // React.useEffect(() => {
    //     // console.log(selectedCountry)
    //     console.log(props.countriesData)
    //     const svg = d3.select(svgRef.current);
    
    //     const minProp = d3.min(props.data.features, (feature: any) => feature.properties[property]);
    //     const maxProp = d3.max(props.data.features, (feature: any) => feature.properties[property]);
    //     var colorScale = d3.scaleLinear([minProp, maxProp])
    //     var i = colorScale.domain()
    //         .(d3.range(["#326dab29", '#326DAB']));
    
    //     // use resized dimensions
    //     // but fall back to getBoundingClientRect, if no dimensions yet.
    //     const { width, height } =
    //       dimensions || wrapperRef.current.getBoundingClientRect();
    
    //     // projects geo-coordinates on a 2D plane
    //     const projection = geoMercator()
    //       .fitSize([width, height], data)
    //       .precision(100);
    
    //     // takes geojson data,
    //     // transforms that into the d attribute of a path element
    //     const pathGenerator = geoPath().projection(projection);
    
    //     // zoom
    //     const maxScale=4;
    //     var zoomListener = d3
    //       .zoom()
    //       .scaleExtent([0.1, maxScale])
    //       .on("zoom", zoom);
    
    //     var svgContainer=d3.select("#map-container-9123").call(zoomListener);
    //     var svgGroup=svgContainer.append("g")
    //     var wheeled = svgContainer.on("wheel.zoom");
    //     // render each country
    //     svg
    //       .selectAll(".country")
    //       .data(data.features)
    //       .join("path")
    //       .on("click", (event, feature) => {
    //         setSelectedCountry(selectedCountry === feature ? null : feature);
    //       })
    //       .attr("class", "country")
    //       .transition()
    //       .attr("fill", feature => colorScale(feature.properties[property]))
    //       .attr("d", feature => pathGenerator(feature));
    
    //     // render text
    //     // svg
    //     //   .selectAll(".label")
    //     //   .data([selectedCountry])
    //     //   .join("text")
    //     //   .attr("class", "label")
    //     //   .text(
    //     //     feature =>
    //     //       feature &&
    //     //       feature.properties.name +
    //     //         ": " +
    //     //         (countriesData.get(feature.properties.wb_a2) !== undefined ? countriesData.get(feature.properties.wb_a2).value_y : 'no data')
    //     //         // feature.properties[property].toLocaleString()
    //     //   )
    //     //   .attr("x", 10)
    //     //   .attr("y", 25);
    // }, [props.data, dimensions, selectedCountry]);

    return (
        <div // ref={wrapperRef} // (ref) => selected_nodes_table_ref = ref
              // className={styles['geo-chart']}
              id={'map-container-9123'}
            >
              <InfoPopup
              countryName=''
                selectedCountry={''}
                countriesData={new Map()}
              />
              {/* <div className={'buttons-container'}>
                  <button className={'map-button'}>
                    <MapLocationIcon/>
                  </button>
                  <div className={'after-part'}>
                    <button className={'map-button'}>
                      <ZoomPlusIcon/>
                    </button>
                    <button className={'map-button'}>
                      <ZoomMinusIcon/>
                    </button>
                  </div>
              </div> */}
              {/* <svg ref={svgRef} className={styles['map-svg']}></svg> */}
            </div>
    );
};