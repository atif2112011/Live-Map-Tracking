const socketio=require('socket.io');

const InitSocketIO=(server)=>{

    const io=socketio(server);

    return io;

}

module.exports = InitSocketIO;