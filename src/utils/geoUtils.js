/**
 * Calculate distance between two lat/lng points using Haversine formula
 * @returns Distance in kilometers
 */
export const getDistanceKm = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const toRad = (deg) => (deg * Math.PI) / 180;

/**
 * Filter donations within a radius of a center point
 */
export const filterByRadius = (donations, centerLat, centerLng, radiusKm) => {
  return donations.filter((d) => {
    if (!d.lat || !d.lng) return false;
    return getDistanceKm(centerLat, centerLng, d.lat, d.lng) <= radiusKm;
  });
};
