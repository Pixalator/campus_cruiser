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

const mapElement = document.getElementById("map");

var driverMaps = new OlaMapsSDK.OlaMaps({
    apiKey: "HTLvtpZpN9rLVIMYHAr0tcKw7Vvw0Y8sjoX0yutE",
});

var myMap = driverMaps.init({
    style: "https://api.olamaps.io/tiles/vector/v1/styles/default-light-standard/style.json",
    container: "map",
    center: [77.6196390456908, 12.93321052215299],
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
        driverMaps
            .addMarker({ offset: [0, 6], anchor: 'bottom' })
            .setLngLat([longitude, latitude]) // Use dynamic latitude/longitude
            .addTo(myMap);

        console.log(`Location for user ${id} set to [${longitude}, ${latitude}]`);
        
        console.log("driver map is working");
    });
    
});