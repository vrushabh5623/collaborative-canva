# Architecture Documentation

## System Overview

Collaborative Canvas is a real-time collaborative drawing system built on WebSockets. It uses a client-server architecture where:
- **Server**: Node.js with Express and native WebSocket (ws library)
- **Clients**: Vanilla JavaScript with HTML5 Canvas API
- **Protocol**: JSON-based WebSocket messages


### Drawing Action Flow
```
User Draws
    ↓
Canvas Manager detects mouse event
    ↓
Draw locally on canvas
    ↓
WebSocket Manager sends draw action
    ↓
Server receives draw message
    ↓
Server adds action to DrawingState
    ↓
Server broadcasts to all clients in room
    ↓
Other clients receive draw message
    ↓
Remote canvases render the action
```

### Undo Flow (Global)
```
User clicks Undo
    ↓
WebSocket Manager sends undo request
    ↓
Server receives undo message
    ↓
DrawingState.undo() moves pointer back
    ↓
Server broadcasts undo to all clients
    ↓
Clients request full state redraw
    ↓
Canvases redraw using actions up to new pointer
```

### New User Join Flow
```
User opens app
    ↓
WebSocket connects to server
    ↓
Client generates unique user ID
    ↓
Server sends user-connected message
    ↓
User joins room with room ID
    ↓
WebSocket sends join-room message
    ↓
Server creates/gets room
    ↓
Server adds user to room
    ↓
Server sends initial-state (all actions + users)
    ↓
Server broadcasts user-joined to others
    ↓
Client renders existing canvas
    ↓
Client updates user list
```