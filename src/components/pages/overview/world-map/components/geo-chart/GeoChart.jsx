import React, { useRef, useEffect, useState } from "react";
import { select, geoPath, geoMercator, min, max, scaleLinear, zoom } from "d3";
import * as d3 from 'd3';
import useResizeObserver from "./useResizeObserver";
import './geo-chart.scss';
import MapLocationIcon from '../../../../../../assets/overview/map-location-icon.svg';
import { InfoPopup } from '../infoPopup/infoPopup';

/**
 * Component that renders a map of Germany.
 */

export function GeoChart({ data, countriesData}) {
  const svgRef = useRef();
  const wrapperRef = useRef();
  const dimensions = useResizeObserver(wrapperRef);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countyData] = useState({counntyObj: null});
  const [zoomData] = React.useState({data: [], zoomObj: null});

  // will be called initially and on every data change
  useEffect(() => {
    const svg = select(svgRef.current);

    function getValue(countryName) {
      var minValue = 0;
      if (countriesData.get(countryName) !== undefined) {
        minValue = countriesData.get(countryName).value_y;
      }
      return minValue;
    }

    function getMinValue(countryName) {
      var minValue = 10000000000;
      if (countriesData.get(countryName) !== undefined) {
        minValue = countriesData.get(countryName).value_y;
      }
      return minValue;
    }

    function getMaxValue(countryName) {
      var minValue = -10000000000;
      if (countriesData.get(countryName) !== undefined) {
        minValue = countriesData.get(countryName).value_y;
      }
      return minValue;
    }

    const minProp = min(data.features, feature => getMinValue(feature.properties.wb_a2));
    const maxProp = max(data.features, feature => getMaxValue(feature.properties.wb_a2));
    const colorScale = scaleLinear()
      .domain([minProp, maxProp])
      .range(["#326dab29", '#326DAB']);

    // use resized dimensions
    // but fall back to getBoundingClientRect, if no dimensions yet.
    const { width, height } =
      dimensions || wrapperRef.current.getBoundingClientRect();

    // projects geo-coordinates on a 2D plane
    const projection = geoMercator()
      .fitSize([width, height], data)
      .precision(100);

    // takes geojson data,
    // transforms that into the d attribute of a path element
    const pathGenerator = geoPath().projection(projection);

    function getFillColor (countryName) {
      var fillColor = "#FFFFFF";
      if (countriesData.get(countryName) !== undefined) {
        fillColor = colorScale(countriesData.get(countryName).value_y);
      }
      return fillColor;
    }

    // render each country
    svg
      .select('g')
      .selectAll(".country")
      .data(data.features)
      .join("path")
      .on("mouseover", (event, feature) => {
        countyData.counntyObj = feature;
      })
      .attr("id", feature => feature.properties.wb_a2)
      .attr("class", "country")
      .transition()
      .attr("fill", feature => getFillColor(feature.properties.wb_a2))
      .attr("d", feature => pathGenerator(feature));
  }, [data, dimensions, countriesData]);

  function onCancelZoomClick ( e ) {
    const svg = select(svgRef.current);
    svg
      .select('g')
      .transition()
      .call(zoomData.zoomObj.transform, d3.zoomIdentity.translate(0, 0).scale(1))
  };

  function mouseMoveHandler ( e ) {
    var newSelectedCountry = null;
    var mapInfoPopup = document.getElementById('map-info-popup-282987');
    if (e.srcElement.className.baseVal !== undefined) {
      if (e.srcElement.className.baseVal === 'country') {
        mapInfoPopup.style.top = `${e.clientY - 3}px`;
        mapInfoPopup.style.left = `${e.clientX}px`;
        //
        newSelectedCountry = e.srcElement.id;
      }
      else {
        mapInfoPopup.style.top = `${0}px`;
        mapInfoPopup.style.left = `${0}px`;
      }
    }
    else {
      mapInfoPopup.style.top = `${0}px`;
      mapInfoPopup.style.left = `${0}px`;
    }
    setSelectedCountry(newSelectedCountry);
  };

  useEffect(() => {
    const svg = select(svgRef.current);

    let myZoom = zoom()
      .on('zoom', handleZoom);

    zoomData.zoomObj = myZoom;

    function handleZoom(e) {
      svg
        .select('g')
        .attr('transform', e.transform);
    }

    function initZoom() {
      svg
        .select('g')
        .call(myZoom);
    }
    
    initZoom();
    
    document.addEventListener("mousemove", mouseMoveHandler);
    return () => {
      document.removeEventListener("mousemove", mouseMoveHandler);
    };
  }, []);

  return (
    <div ref={wrapperRef}
      className={'geo-chart-892872'}
      id={'map-container-9123'}
    >
      <InfoPopup
        countryName={countyData.counntyObj !== null ? countyData.counntyObj.properties.name : ''}
        selectedCountry={selectedCountry}
        countriesData={countriesData}
      />
      <div className={'buttons-container'}>
          <button className={'map-button'}
            onClick={onCancelZoomClick}
          >
            <MapLocationIcon/>
          </button>
      </div>
      <svg ref={svgRef} className={'map-svg'}>
        <g></g>
      </svg>
    </div>
  );
}