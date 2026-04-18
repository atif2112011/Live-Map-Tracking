const express=require('express');
const InitSocketIO = require('./utils/socketio');
const app=express();
const http=require('http')
const server=http.createServer(app);
const path=require('path');
const LocationRouter = require('./routes/socket');
const cors=require('cors');

const io=InitSocketIO(server);
app.set('view engine','ejs');
app.use(cors());
app.use(express.static(path.join(__dirname,"public")));
const usersOnline = new Map();
io.on('connection',(socket)=>{
    console.log('A user connected:', socket.id);
    usersOnline.set(socket.id, { id: socket.id });
    io.emit('user-count', usersOnline.size);
    for (let [id, user] of usersOnline) {
      if (id !== socket.id) {
        io.to(id).emit("receive-location", {
          id: user.id,
          latitude: user.lat,
          longitude: user.lng,
        });
      }
    }
    LocationRouter(socket,io,usersOnline);
});


app.get('/',(req,res)=>{
    res.render('index');
});

server.listen(3000,()=>{
    console.log('Server is running on port 3000');
})