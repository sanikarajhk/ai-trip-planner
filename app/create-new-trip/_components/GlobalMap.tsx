"use client";

import React, { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

function GlobalMap() {
    const mapContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        mapboxgl.accessToken = process?.env?.NEXT_PUBLIC_MAPBOX_API_KEY as string;
        const map = new mapboxgl.Map({
            container: mapContainerRef?.current as HTMLElement, // container ID
            style: 'mapbox://styles/mapbox/streets-v12', // style URL
            center: [-74.5, 40], // starting position [lng, lat]
            zoom: 9, // starting zoom
        });
    }, [])
  return (
    <div ref={mapContainerRef}
        style={{
            width:'95%',
            height:'85vh',
            borderRadius:20
        }}
        >
        </div>
  )
}

export default GlobalMap