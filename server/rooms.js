const DrawingState = require('./drawing-state');

class Room {
  constructor(id) {
    this.id = id;
    this.users = new Map(); // userId -> ws
    this.drawingState = new DrawingState();
  }

  addUser(userId, ws) {
    this.users.set(userId, ws);
  }

  removeUser(userId) {
    this.users.delete(userId);
  }

  getUsers() {
    return Array.from(this.users.keys());
  }

  broadcast(message, excludeUserId = null) {
    const data = JSON.stringify(message);
    this.users.forEach((ws, userId) => {
      if (excludeUserId !== userId && ws.readyState === 1) { // 1 = OPEN
        ws.send(data);
      }
    });
  }
}

class RoomManager {
  constructor() {
    this.rooms = new Map(); // roomId -> Room
  }

  getOrCreateRoom(roomId) {
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, new Room(roomId));
    }
    return this.rooms.get(roomId);
  }

  getRoom(roomId) {
    return this.rooms.get(roomId);
  }

  deleteRoom(roomId) {
    this.rooms.delete(roomId);
  }
}

module.exports = RoomManager;
