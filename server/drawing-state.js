class DrawingState {
  constructor() {
    this.actions = [];
    this.pointer = -1;
  }

  addAction(action) {
    // If we're not at the end, remove redo history
    if (this.pointer < this.actions.length - 1) {
      this.actions = this.actions.slice(0, this.pointer + 1);
    }
    this.actions.push(action);
    this.pointer = this.actions.length - 1;
  }

  undo() {
    if (this.pointer > -1) {
      this.pointer--;
    }
  }

  redo() {
    if (this.pointer < this.actions.length - 1) {
      this.pointer++;
    }
  }

  clear() {
    this.actions = [];
    this.pointer = -1;
  }

  getState() {
    return {
      actions: this.actions.slice(0, this.pointer + 1),
      pointer: this.pointer
    };
  }
}

module.exports = DrawingState;
