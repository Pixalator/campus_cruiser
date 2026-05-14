

 function form_connection(io) {
  io.on('connection', (socket) => {
    console.log('A user connected',socket.id);
    socket.on("send_location",function(data){
      console.log(data)
      io.emit("receive-location",{id:socket.id, ...data})
    })
});
}





module.exports = {form_connection}
