// Request queue untuk menangani concurrent requests
class RequestQueue {
  private queue: Array<() => Promise<any>> = [];
  private processing = false;
  private maxConcurrent: number;
  private currentlyProcessing = 0;

  constructor(maxConcurrent = 3) {
    this.maxConcurrent = maxConcurrent;
  }

  async add<T>(task: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await task();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });
      
      this.processQueue();
    });
  }

  private async processQueue() {
    if (this.currentlyProcessing >= this.maxConcurrent || this.queue.length === 0) {
      return;
    }

    this.currentlyProcessing++;
    const task = this.queue.shift();
    
    if (task) {
      try {
        await task();
      } catch (error) {
        console.error('Task execution error:', error);
      } finally {
        this.currentlyProcessing--;
        // Process next task
        setImmediate(() => this.processQueue());
      }
    }
  }

  getQueueStatus() {
    return {
      queueLength: this.queue.length,
      processing: this.currentlyProcessing,
      maxConcurrent: this.maxConcurrent
    };
  }
}

// Global request queue instances
export const pdfQueue = new RequestQueue(2); // Max 2 concurrent PDF operations
export const dbQueue = new RequestQueue(5);  // Max 5 concurrent DB operations
export const generalQueue = new RequestQueue(10); // Max 10 concurrent general operations

// Helper function untuk wrap database operations
export async function withDbQueue<T>(operation: () => Promise<T>): Promise<T> {
  return dbQueue.add(operation);
}

// Helper function untuk wrap PDF operations
export async function withPdfQueue<T>(operation: () => Promise<T>): Promise<T> {
  return pdfQueue.add(operation);
}

// Helper function untuk wrap general operations
export async function withGeneralQueue<T>(operation: () => Promise<T>): Promise<T> {
  return generalQueue.add(operation);
}