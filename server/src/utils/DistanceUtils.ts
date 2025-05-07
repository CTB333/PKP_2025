// Define a type for the coordinate object
type Coordinate = {
  lat: number; // Latitude in degrees
  lng: number; // Longitude in degrees
};

// Helper function: Converts degrees to radians (arrow function)
const degreesToRadians = (degrees: number): number => degrees * (Math.PI / 180);

// Main function: Calculates the distance between two coordinates using the Haversine formula (arrow function)
const calculateHaversineDistance = (
  point1: Coordinate,
  point2: Coordinate
): number => {
  const R = 3958.8; // Radius of Earth in miles

  // Convert latitude and longitude from degrees to radians
  const lat1 = degreesToRadians(point1.lat);
  const lon1 = degreesToRadians(point1.lng);
  const lat2 = degreesToRadians(point2.lat);
  const lon2 = degreesToRadians(point2.lng);

  // Differences in latitude and longitude
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;

  // Haversine formula
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  // Distance in miles
  return R * c;
};

const testDistance = () => {
  // Example usage
  const buffalo: Coordinate = { lat: 42.8864, lng: -78.8784 }; // Buffalo, NY
  const rochester: Coordinate = { lat: 43.1566, lng: -77.6088 }; // Rochester, NY

  const distance = calculateHaversineDistance(buffalo, rochester);
  console.log(
    `The distance between Buffalo, NY and Rochester, NY is ${distance.toFixed(
      2
    )} miles.`
  );
};

const DistanceUtils = {
  calculateHaversineDistance,
  testDistance,
};

export default DistanceUtils;
