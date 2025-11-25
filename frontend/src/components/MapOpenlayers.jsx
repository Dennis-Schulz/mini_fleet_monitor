import React, { useEffect, useRef } from "react";
import "ol/ol.css";
import { Map, View } from "ol";
import { Tile as TileLayer, Vector as VectorLayer } from "ol/layer";
import { OSM } from "ol/source";
import { Vector as VectorSource } from "ol/source";
import { Point } from "ol/geom";
import Feature from "ol/Feature";
import { fromLonLat } from "ol/proj";
import { Icon, Style, Text, Fill, Stroke } from "ol/style";
import Robot from "../../src/assets/img/robot.jpg";

export default function MapOpenlayers({ robots }) {
  const mapRef = useRef();
  const sourceRef = useRef(new VectorSource());
  const mapInstance = useRef(null);

  useEffect(() => {
    mapInstance.current = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({ source: new OSM() }),
        new VectorLayer({ source: sourceRef.current }),
      ],
      view: new View({
        center: fromLonLat([7.0, 51.45]),
        zoom: 11,
      }),
    });

    return () => mapInstance.current?.setTarget(null);
  }, []);

  useEffect(() => {
    if (!mapInstance.current) return;

    sourceRef.current.clear();

    robots.forEach((robot) => {
      if (robot.lat == null || robot.lon == null) return;

      const feature = new Feature({
        geometry: new Point(fromLonLat([robot.lon, robot.lat])),
      });

      feature.setStyle(
        new Style({
          image: new Icon({
            src: Robot,
            scale: 0.2,
          }),
          text: new Text({
            text: robot.name,
            font: "bold 14px Arial",
            fill: new Fill({ color: "#000000" }),
            stroke: new Stroke({ color: "#ffffff", width: 2 }),
            offsetY: 25, 
            textAlign: "center",
          }),
        })
      );

      sourceRef.current.addFeature(feature);
    });


    if (robots.length > 0) {
      const extent = sourceRef.current.getExtent();
      mapInstance.current.getView().fit(extent, {
        padding: [50, 50, 50, 50],
        maxZoom: 16,
        duration: 400,
      });
    }
  }, [robots]);

  return <div ref={mapRef} style={{ width: "100%", height: "100%" }}></div>;
}
