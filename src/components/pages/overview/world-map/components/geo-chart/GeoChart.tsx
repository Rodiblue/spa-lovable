import React, { useRef, useEffect, useState } from "react";
import { select, geoPath, geoMercator, min, max, scaleLinear, zoom } from "d3";
import * as d3 from 'd3';
import useResizeObserver from "./useResizeObserver";
import './geo-chart.scss';
import MapLocationIcon from '../../../../../../assets/overview/map-location-icon.svg?react';
import { InfoPopup } from '../infoPopup/infoPopup';

interface GeoChartProps {
  data: any;
  countriesData: Map<string, any>;
}

const GeoChart: React.FC<GeoChartProps> = ({ data, countriesData }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const dimensions = useResizeObserver(wrapperRef);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [countyData] = useState<{ counntyObj: any | null }>({ counntyObj: null });
  const [zoomData] = React.useState<{ data: any[]; zoomObj: any }>({ data: [], zoomObj: null });

  useEffect(() => {
    const svg = select(svgRef.current);

    function getMinValue(countryName: string) {
      let minValue = 10000000000;
      if (countriesData.get(countryName) !== undefined) {
        minValue = countriesData.get(countryName).value_y;
      }
      return minValue;
    }

    function getMaxValue(countryName: string) {
      let minValue = -10000000000;
      if (countriesData.get(countryName) !== undefined) {
        minValue = countriesData.get(countryName).value_y;
      }
      return minValue;
    }

    // Ensure minProp and maxProp are numbers, not undefined
    const minPropRaw = min(data.features, (feature: any) => getMinValue(feature.properties.wb_a2));
    const maxPropRaw = max(data.features, (feature: any) => getMaxValue(feature.properties.wb_a2));
    const minProp = typeof minPropRaw === 'number' ? minPropRaw : 0;
    const maxProp = typeof maxPropRaw === 'number' ? maxPropRaw : 1;
    // Use numbers for .range (for color interpolation)
    const colorScale = scaleLinear<number, number>()
      .domain([minProp, maxProp])
      .range([0, 1]);
    const colorStart = '#326dab29';
    const colorEnd = '#326DAB';

    const { width, height } =
      dimensions || wrapperRef.current!.getBoundingClientRect();

    const projection = geoMercator()
      .fitSize([width, height], data)
      .precision(100);

    const pathGenerator = geoPath().projection(projection);

    function interpolateColor(t: number): string {
      // Simple linear interpolation between two hex colors
      // (for more advanced, use d3.interpolateRgb)
      // Here, we use d3.interpolateRgb for accuracy
      return (d3.interpolateRgb as (a: string, b: string) => (t: number) => string)(colorStart, colorEnd)(t);
    }

    function getFillColor(countryName: string): string {
      let fillColor = "#FFFFFF";
      if (countriesData.get(countryName) !== undefined) {
        const t = colorScale(countriesData.get(countryName).value_y);
        fillColor = interpolateColor(t);
      }
      return fillColor;
    }

    svg
      .select('g')
      .selectAll<SVGPathElement, any>(".country")
      .data(data.features)
      .join("path")
      .on("mouseover", (_: any, feature: any) => {
        countyData.counntyObj = feature;
      })
      .attr("id", (feature: any) => feature.properties.wb_a2)
      .attr("class", "country")
      .transition()
      .attr("fill", (feature: any) => getFillColor(feature.properties.wb_a2))
      .attr("d", (feature: any) => pathGenerator(feature));
  }, [data, dimensions, countriesData]);

  function onCancelZoomClick(_: React.MouseEvent<HTMLButtonElement>) {
    const svg = select(svgRef.current);
    svg
      .select('g')
      .transition()
      .call((zoomData.zoomObj as any).transform, d3.zoomIdentity.translate(0, 0).scale(1));
  }

  function mouseMoveHandler(e: MouseEvent) {
    let newSelectedCountry: string | null = null;
    const mapInfoPopup = document.getElementById('map-info-popup-282987');
    if (mapInfoPopup && (e.target as Element).classList?.contains('country')) {
      mapInfoPopup.style.top = `${e.clientY - 3}px`;
      mapInfoPopup.style.left = `${e.clientX}px`;
      newSelectedCountry = (e.target as Element).id;
    } else if (mapInfoPopup) {
      mapInfoPopup.style.top = `0px`;
      mapInfoPopup.style.left = `0px`;
    }
    setSelectedCountry(newSelectedCountry);
  }

  useEffect(() => {
    const svg = select(svgRef.current);

    let myZoom = zoom().on('zoom', handleZoom);
    zoomData.zoomObj = myZoom;

    function handleZoom(e: any) {
      svg.select('g').attr('transform', e.transform);
    }

    function initZoom() {
      svg.select('g').call(myZoom as any);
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
        selectedCountry={selectedCountry ?? ''}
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
};

export default GeoChart; 