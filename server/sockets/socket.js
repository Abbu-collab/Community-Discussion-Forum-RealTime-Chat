const Message = require("../models/Message");

const socketHandler = (io) => {

  io.on("connection", (socket) => {

    console.log("User Connected");

    socket.on("joinRoom", (roomId) => {
      socket.join(roomId);
    });

    socket.on("sendMessage", async (data) => {

      const message = new Message({
        roomId: data.roomId,
        sender: data.sender,
        text: data.text
      });

      await message.save();

      io.to(data.roomId).emit(
        "receiveMessage",
        data
      );
    });

    socket.on("disconnect", () => {
      console.log("User Disconnected");
    });

  });

};

module.exports = socketHandler;