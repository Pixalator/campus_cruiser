

const socket = io();



if (navigator.geolocation) {
  navigator.geolocation.watchPosition((driver_position) => {
      const { latitude, longitude } = driver_position.coords;
      console.log('Current location:', latitude, longitude);
      socket.emit("send_location", { latitude, longitude });
  }, (error) => {
      console.error('Geolocation error:', error);
  }, {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 5000
  });
}





//******************************************fetch live location*********************************************



//***************************************Intialised OLA MAPS SDK**********************************************
const form = document.getElementById("geocode-form");
const mapElement = document.getElementById("map");

const olaMaps = new OlaMapsSDK.OlaMaps({
  apiKey: "HTLvtpZpN9rLVIMYHAr0tcKw7Vvw0Y8sjoX0yutE",
});

var myMap = olaMaps.init({
  style:
  "https://api.olamaps.io/tiles/vector/v1/styles/default-light-standard/style.json",
  container: "map",
  center: [79.067925, 21.147105],
  zoom: 15,
});


const get_location = document.getElementById("get-location");
console.log(get_location);

// Listening for location updates
socket.on("receive-location", (data) => {
    const { id, latitude, longitude } = data;
    
    get_location.addEventListener('click', () => {
        // Set the map center to the received location
        myMap.setCenter([longitude, latitude]);

        // Add a marker at the received location
        olaMaps
            .addMarker({ offset: [0, 6], anchor: 'bottom' })
            .setLngLat([longitude, latitude]) // Use dynamic latitude/longitude
            .addTo(myMap);

        console.log(`Location for user ${id} set to [${longitude}, ${latitude}]`);
        
        console.log("driver map is working");
    });
    
});









//******************************************GEO_CODE API*********************************************
async function api_geocode_fetch(location_varaible) {
  //geocoding api
  const geocoding_api = `https://api.olamaps.io/places/v1/geocode?address=${encodeURIComponent(
    location_varaible
  )}&api_key=HTLvtpZpN9rLVIMYHAr0tcKw7Vvw0Y8sjoX0yutE`;

  const response = await fetch(geocoding_api);
  const data = await response.json();
  console.log("location_variable_data:", data);
  let loaction_coordinate = data.geocodingResults[0].geometry.location;

  let loaction_marker = olaMaps
    .addMarker({ offset: [0, 0], anchor: "bottom" })
    .setLngLat(loaction_coordinate)
    .addTo(myMap);

  return loaction_coordinate;
}

//**************************************URL encoding for routing apis******************************************
function url_encoded_coordinates(data) {

  const legs = data.routes[0].legs;
  let coordinatesArray = [];

  // Loop through each leg
  legs.forEach((leg) => {
    const steps = leg.steps; // Get the steps for the current leg

    // Loop through each step in the current leg
    steps.forEach((step) => {
      coordinatesArray.push(step.start_location);
      coordinatesArray.push(step.end_location);
    });
  });

  console.log("coordinatesArray:", coordinatesArray.length);

// return coordinatesArray

  const encodedString = coordinatesArray
  .map((coord) => {
    // const lat = coord.lat.toFixed(6);  // Round to 6 decimal places
    // const lng = coord.lng.toFixed(6);  // Round to 6 decimal places
    return `${coord.lat}%2C${coord.lng}`;
  })
  .join("%7C");


  console.log(encodedString);
  return encodedString;
}

//**************************************extracting Array of lng lat pair***********************************

function extractLngLat(data) {
  const snapped_points = data.snapped_points;
  console.log("snapped_points", snapped_points);
  let coordinates = [];

  snapped_points.forEach((snapped_point) => {
    // Extract both start and end location lat/lng pairs
    coordinates.push([snapped_point.location.lng, snapped_point.location.lat]);
  });
  // console.log("coordinates : ", coordinates);
  return coordinates;
}

//***************************************UI route and layers************************************************

function draw_route(Lng_lat_coordinates, polylineID) {

  // Check if the source already exists
  if (myMap.getSource(polylineID)) {
    myMap.removeLayer(polylineID);    // Remove the existing layer
    myMap.removeSource(polylineID);   // Remove the existing source
  }

  // Add the new route source
  myMap.addSource(polylineID, {
    type: "geojson",
    data: {
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: Lng_lat_coordinates,
      },
    },
  });

  // Add the new route layer
  myMap.addLayer({
    id: polylineID,
    type: "line",
    source: polylineID,
    layout: { "line-join": "round", "line-cap": "round" },
    paint: {
      "line-color": "#f00",
      "line-width": 4,
    },
  });

  // Optionally, handle map click to remove the layer and source
  myMap.on("click", () => {
    if (myMap.getLayer(polylineID)) {
      myMap.removeLayer(polylineID);
    }
    if (myMap.getSource(polylineID)) {
      myMap.removeSource(polylineID);
    }
  });
}










//*********************************************OPTIMISING ROUTES***********************************************

async function optimising_route(start,end) {
  console.log("start :", start);
  console.log("end :", end);
  myMap.setCenter(start);

let apiUrl_routing = `https://api.olamaps.io/routing/v1/directions?origin=${start.lat}%2C${start.lng}&destination=${end.lat}%2C${end.lng}&mode=driving&alternatives=false&steps=true&overview=full&language=en&traffic_metadata=false&api_key=HTLvtpZpN9rLVIMYHAr0tcKw7Vvw0Y8sjoX0yutE`;



  const response_route = await fetch(apiUrl_routing, {
    method: "POST",
  });

  console.log(response_route);
  console.log(apiUrl_routing);

  const route_data = await response_route.json();
  console.log("route_data", route_data);


      


  let polyline_id = route_data.routes[0].overview_polyline;

  const apiUrl_road_snap =`https://api.olamaps.io/routing/v1/snapToRoad?points=${url_encoded_coordinates(route_data)}&enhancePath=true&api_key=HTLvtpZpN9rLVIMYHAr0tcKw7Vvw0Y8sjoX0yutE`;


  const response_road_snap = await fetch(apiUrl_road_snap, {
    method: "GET",
  });

  const road_data = await response_road_snap.json();
  // console.log("road_data :",road_data);

  const LnglatArray = extractLngLat(road_data);
  // console.log("LnglatArray:",LnglatArray);
// console.log("polyline",polyline_id)
draw_route(LnglatArray,polyline_id)

}



//************************************************FUNCTIONALITY************************************************
form.addEventListener("submit", async function (event) {
  event.preventDefault();
  try {
    const start = document.getElementById("start").value;
    const drop = document.getElementById("drop").value;

    await optimising_route(
      await api_geocode_fetch(start),
      await api_geocode_fetch(drop),
    );
  } catch (error) {
    console.error("Error:", error);
    alert("Failed to fetch location");
  }
});
