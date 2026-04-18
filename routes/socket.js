const LocationRouter = (socket, io, usersOnline) => {
  socket.on("send-location", (data) => {
    console.log("lat:", data.latitude, "lng:", data.longitude);
    usersOnline.set(socket.id, { id: socket.id, lat: data.latitude, lng: data.longitude });
    // Broadcast the location to all connected clients except the sender
    for (let [id, user] of usersOnline) {
      if (id !== socket.id) {
        io.to(id).emit("receive-location", {
          id: user.id,
          latitude: user.lat,
          longitude: user.lng,
        });
      }
    }

    io.emit("receive-location", {
      id: socket.id,
      latitude: data.latitude,
      longitude: data.longitude,
    });
  });

  socket.on("disconnect", () => {
    io.emit("user-disconnected", socket.id);
    usersOnline.delete(socket.id);
    io.emit("user-count", usersOnline.size);
  });
  
};
module.exports = LocationRouter;
