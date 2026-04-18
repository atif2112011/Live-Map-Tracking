const socket = io();

//check if geolocation is supported in the browser
if(navigator.geolocation){
navigator.geolocation.watchPosition((position)=>{
    const {latitude,longitude}=position.coords;
    socket.emit('send-location',{latitude,longitude});
   
},
(err)=>{
    console.error('Error getting location:', err);
},
{
    enableHighAccuracy:true,
    maximumAge:0,
    timeout:5000
});
}
else
{
    alert('Geolocation is not supported by your browser');
}

// Initialize the map
const map = L.map('map').setView([0,0],10);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const markers={};

socket.on('receive-location',(data)=>{
    map.setView([data.latitude,data.longitude],16);
    if(markers[data.id]){
        markers[data.id].setLatLng([data.latitude,data.longitude]);
    }else
    {
        markers[data.id]=L.marker([data.latitude,data.longitude]).addTo(map).bindPopup(`User: ${data.id}`).openPopup();
    }
})

socket.on('user-disconnected',(id)=>{
    if(markers[id]){
        map.removeLayer(markers[id]);
        delete markers[id];
    }
})

socket.on('user-count',(count)=>{
    document.getElementById('users-online').textContent=`${count}`;  
})