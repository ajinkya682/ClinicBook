/**
 * Socket.io Real-Time Event Coordinator
 * @param {Object} io Socket.io server instance.
 */
function socketHandler(io) {
  console.log('[SOCKET] Real-Time Socket Gateway successfully initialized.');

  io.on('connection', (socket) => {
    console.log(`[SOCKET] Client connected: ${socket.id}`);

    // Join room for specific entities (Patients, Doctors, Clinics, Admin)
    socket.on('join_room', (roomId) => {
      socket.join(roomId);
      console.log(`[SOCKET] Socket ${socket.id} joined channel: ${roomId}`);
    });

    // Real-time clinical queue synchronization event
    socket.on('queue_update', (data) => {
      const { clinicId } = data;
      console.log(`[SOCKET] Queue updated for clinic ${clinicId}. Broadcasting sync events...`);
      socket.to(`clinic_${clinicId}`).emit('queue_sync', data);
    });

    // Chat message routing event
    socket.on('send_message', (data) => {
      const { chatId, recipientId } = data;
      console.log(`[SOCKET] Outbound message on chat ${chatId} for recipient ${recipientId}`);
      socket.to(`chat_${chatId}`).emit('new_message', data);
      socket.to(`user_${recipientId}`).emit('message_alert', data);
    });

    // Telehealth video session signals (WebRTC coordination)
    socket.on('video_signal', (data) => {
      const { roomId } = data;
      socket.to(roomId).emit('video_stream_signal', data);
    });

    socket.on('disconnect', () => {
      console.log(`[SOCKET] Client disconnected: ${socket.id}`);
    });
  });
}

export default socketHandler;
export { socketHandler };
