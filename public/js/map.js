console.log(location)
const map = new maplibregl.Map({
  container: 'map', // ID of the div
  style:mapApiKey , // Open source style
  center:  mapCoordinates, // [lng, lat] - Delhi
  zoom: 10
});

// Add zoom and rotation controls
map.addControl(new maplibregl.NavigationControl());

new maplibregl.Marker({color: "red"})
  .setLngLat( mapCoordinates)
  .setPopup(new maplibregl.Popup().setHTML(""))
  .addTo(map);
