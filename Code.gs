/**
 * DRIVE_TIME(origin, destination)
 * Returns estimated driving time in minutes (numeric).
 *
 * @param {string} origin - Start address or "lat,lng"
 * @param {string} destination - End address or "lat,lng"
 * @return {number} Drive time in minutes
 * @customfunction
 */
function DRIVE_TIME(origin, destination) {
  if (!origin || !destination) return 'Missing address!';
  
  const directions = Maps.newDirectionFinder()
    .setOrigin(origin)
    .setDestination(destination)
    .setMode(Maps.DirectionFinder.Mode.DRIVING)
    .getDirections();
  
  if (!directions.routes.length) return 'No result! Double-check address.';
  
  const seconds = directions.routes[0].legs[0].duration.value;
  return Math.round(seconds / 60);
}
