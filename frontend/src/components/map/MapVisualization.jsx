import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getStatusColor } from '../../data/mockData';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export const MapVisualization = ({ results, selectedPlot, onPlotSelect }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layersRef = useRef([]);

  useEffect(() => {
    // Initialize map
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        center: [12.9716, 77.5946], // Bangalore coordinates
        zoom: 12,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);
    }

    // Clear existing layers
    layersRef.current.forEach(layer => {
      mapInstanceRef.current.removeLayer(layer);
    });
    layersRef.current = [];

    if (results && results.length > 0) {
      // Add polygons for each result
      results.forEach(plot => {
        const color = getStatusColor(plot.status);
        const latLngs = plot.coordinates.map(coord => [coord[0], coord[1]]);

        const polygon = L.polygon(latLngs, {
          color: color,
          fillColor: color,
          fillOpacity: 0.4,
          weight: 3,
        }).addTo(mapInstanceRef.current);

        // Add popup
        const popupContent = `
          <div style="font-family: system-ui, sans-serif;">
            <h3 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">${plot.plotNumber}</h3>
            <p style="margin: 4px 0; font-size: 12px;"><strong>Owner:</strong> ${plot.owner}</p>
            <p style="margin: 4px 0; font-size: 12px;"><strong>Area:</strong> ${plot.area} ${plot.unit}</p>
            <p style="margin: 4px 0; font-size: 12px;"><strong>Village:</strong> ${plot.village}</p>
            <p style="margin: 4px 0; font-size: 12px;">
              <strong>Status:</strong> 
              <span style="color: ${color}; font-weight: 600;">${plot.status.toUpperCase()}</span>
            </p>
          </div>
        `;
        polygon.bindPopup(popupContent);

        // Add click handler
        polygon.on('click', () => {
          onPlotSelect(plot);
        });

        layersRef.current.push(polygon);
      });

      // Fit map to show all polygons
      const group = L.featureGroup(layersRef.current);
      mapInstanceRef.current.fitBounds(group.getBounds(), { padding: [50, 50] });

      // If a specific plot is selected, highlight it
      if (selectedPlot) {
        const selectedLayer = layersRef.current.find((layer, index) => 
          results[index].id === selectedPlot.id
        );
        if (selectedLayer) {
          selectedLayer.openPopup();
        }
      }
    }

    return () => {
      // Cleanup
    };
  }, [results, selectedPlot, onPlotSelect]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full rounded-lg" style={{ minHeight: '500px' }} />
    </div>
  );
};