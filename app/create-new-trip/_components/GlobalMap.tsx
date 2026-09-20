"use client";

import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { AlertCircle, Compass } from 'lucide-react';

interface GlobalMapProps {
  destination?: string;
  coordinates?: [number, number]; // [lng, lat]
}

function GlobalMap({ destination, coordinates }: GlobalMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markerRef = useRef<mapboxgl.Marker | null>(null);
  const mapLoadedRef = useRef(false);
  const pendingCoordsRef = useRef<[number, number] | undefined>(coordinates);
  const [tokenMissing, setTokenMissing] = useState(
    () => !process.env.NEXT_PUBLIC_MAPBOX_API_KEY
  );

  pendingCoordsRef.current = coordinates;

  const applyLocation = (map: mapboxgl.Map, coords: [number, number], animate: boolean) => {
    if (animate) {
      map.flyTo({
        center: coords,
        zoom: 11,
        duration: 2500,
        essential: true,
      });
    } else {
      map.setCenter(coords);
      map.setZoom(10);
    }

    if (markerRef.current) {
      markerRef.current.setLngLat(coords);
    } else {
      markerRef.current = new mapboxgl.Marker({ color: '#e11d48' })
        .setLngLat(coords)
        .addTo(map);
    }
  };

  useEffect(() => {
    const token = process.env.NEXT_PUBLIC_MAPBOX_API_KEY;
    if (!token) {
      setTokenMissing(true);
      return;
    }
    setTokenMissing(false);
    mapboxgl.accessToken = token;

    const container = mapContainerRef.current;
    if (!container) return;

    const initialCenter: [number, number] = pendingCoordsRef.current || [0, 20];
    const initialZoom = pendingCoordsRef.current ? 10 : 1.8;

    const map = new mapboxgl.Map({
      container,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: initialCenter,
      zoom: initialZoom,
      projection: 'globe',
    });

    mapRef.current = map;
    mapLoadedRef.current = false;

    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'top-right');
    map.addControl(new mapboxgl.FullscreenControl(), 'top-right');

    map.on('style.load', () => {
      map.setFog({
        color: 'rgb(186, 210, 247)',
        'high-color': 'rgb(36, 92, 223)',
        'horizon-blend': 0.02,
        'space-color': 'rgb(11, 11, 25)',
        'star-intensity': 0.6,
      });
    });

    map.on('load', () => {
      mapLoadedRef.current = true;
      map.resize();
      if (pendingCoordsRef.current) {
        applyLocation(map, pendingCoordsRef.current, false);
      }
    });

    const resizeObserver = new ResizeObserver(() => {
      map.resize();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      mapLoadedRef.current = false;
      if (markerRef.current) {
        markerRef.current.remove();
        markerRef.current = null;
      }
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !coordinates || !mapLoadedRef.current) return;
    applyLocation(map, coordinates, true);
  }, [coordinates]);

  if (tokenMissing) {
    return (
      <div className='w-full h-full min-h-[85vh] rounded-2xl border border-dashed border-primary/40 bg-gradient-to-br from-primary/5 via-background to-secondary/20 p-8 flex flex-col items-center justify-center text-center shadow-inner'>
        <div className='w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4'>
          <Compass className='w-8 h-8 text-primary animate-pulse' />
        </div>
        <h3 className='text-xl font-bold mb-2'>Mapbox API Key Required</h3>
        <p className='text-muted-foreground text-sm max-w-md mb-6'>
          To display the interactive 3D global map, please add your Mapbox public token to your{' '}
          <code className='bg-muted px-1.5 py-0.5 rounded font-mono text-xs'>.env.local</code> file:
        </p>
        <div className='bg-muted/80 border rounded-lg px-4 py-3 font-mono text-xs text-left mb-6 max-w-md w-full select-all'>
          NEXT_PUBLIC_MAPBOX_API_KEY=pk.eyJ1...
        </div>
        <div className='flex items-center gap-2 text-xs text-muted-foreground'>
          <AlertCircle className='w-4 h-4 text-amber-500' />
          <span>
            Get a free access token from{' '}
            <a
              href='https://account.mapbox.com/access-tokens/'
              target='_blank'
              rel='noopener noreferrer'
              className='text-primary underline font-medium hover:text-primary/80'
            >
              mapbox.com
            </a>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className='relative w-full h-full min-h-[85vh] rounded-2xl overflow-hidden shadow-lg border border-border'>
      {destination && (
        <div className='absolute top-4 left-4 z-10 bg-white/90 dark:bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md text-xs font-semibold flex items-center gap-1.5 border border-border'>
          <span className='w-2 h-2 rounded-full bg-rose-500 animate-ping' />
          <span>{destination}</span>
        </div>
      )}
      <div ref={mapContainerRef} className='absolute inset-0 w-full h-full' />
    </div>
  );
}

export default GlobalMap;
