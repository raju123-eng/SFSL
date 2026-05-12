import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MAP_CONFIG, DONATION_STATUS, STATUS_COLORS } from '@constants';
import { formatRelative } from '@utils/formatDate';
import Badge from '@components/ui/Badge';

// Fix leaflet default icon issue with bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom colored icon per status
const createStatusIcon = (status) => {
  const colors = {
    [DONATION_STATUS.AVAILABLE]: '#22c55e',
    [DONATION_STATUS.CLAIMED]:   '#3b82f6',
    [DONATION_STATUS.PICKED_UP]: '#f59e0b',
    [DONATION_STATUS.DELIVERED]: '#a855f7',
    [DONATION_STATUS.EXPIRED]:   '#ef4444',
  };
  const color = colors[status] || '#6b7280';

  return L.divIcon({
    className: '',
    html: `<div style="
      width: 32px; height: 32px;
      background: ${color};
      border: 3px solid white;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

// Auto-fit map to markers
const FitBounds = ({ donations }) => {
  const map = useMap();
  useEffect(() => {
    if (donations.length > 0) {
      const bounds = donations
        .filter(d => d.lat && d.lng)
        .map(d => [d.lat, d.lng]);
      if (bounds.length > 0) map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [donations, map]);
  return null;
};

const MapView = ({ donations = [], onDonationClick, userLocation }) => {
  const validDonations = donations.filter(d => d.lat && d.lng);

  return (
    <MapContainer
      center={MAP_CONFIG.DEFAULT_CENTER}
      zoom={MAP_CONFIG.DEFAULT_ZOOM}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer url={MAP_CONFIG.TILE_URL} attribution={MAP_CONFIG.ATTRIBUTION} />

      {validDonations.length > 0 && <FitBounds donations={validDonations} />}

      {/* User location marker */}
      {userLocation && (
        <Marker
          position={[userLocation.lat, userLocation.lng]}
          icon={L.divIcon({
            className: '',
            html: `<div style="width:16px;height:16px;background:#3b82f6;border:3px solid white;border-radius:50%;box-shadow:0 0 0 4px rgba(59,130,246,0.3)"></div>`,
            iconSize: [16, 16], iconAnchor: [8, 8],
          })}
        >
          <Popup><strong>Your Location</strong></Popup>
        </Marker>
      )}

      {/* Donation markers */}
      {validDonations.map((d) => (
        <Marker
          key={d.donationId}
          position={[d.lat, d.lng]}
          icon={createStatusIcon(d.status)}
          eventHandlers={{ click: () => onDonationClick?.(d) }}
        >
          <Popup maxWidth={280}>
            <div className="p-1">
              {d.images?.[0] && (
                <img src={d.images[0]} alt={d.foodName}
                  className="w-full h-32 object-cover rounded-lg mb-2" />
              )}
              <h3 className="font-bold text-dark-900 text-base">{d.foodName}</h3>
              <p className="text-dark-500 text-xs mt-1">{d.quantity} • {d.foodType}</p>
              <p className="text-dark-400 text-xs mt-1">{d.pickupAddress}</p>
              <div className="flex items-center justify-between mt-2">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_COLORS[d.status]?.bg} ${STATUS_COLORS[d.status]?.text}`}>
                  {d.status}
                </span>
                <span className="text-xs text-dark-400">{formatRelative(d.createdAt)}</span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;
