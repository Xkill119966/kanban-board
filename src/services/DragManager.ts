import { Task } from '../types';

// Singleton pattern for drag operations
class DragManager {
  private static instance: DragManager;
  private activeTask: Task | null = null;

  private constructor() {}

  static getInstance(): DragManager {
    if (!DragManager.instance) {
      DragManager.instance = new DragManager();
    }
    return DragManager.instance;
  }

  setActiveTask(task: Task | null) {
    this.activeTask = task;
  }

  getActiveTask(): Task | null {
    return this.activeTask;
  }

  clearActiveTask() {
    this.activeTask = null;
  }
}

export default DragManager;
