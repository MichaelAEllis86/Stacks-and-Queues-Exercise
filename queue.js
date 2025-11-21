/** Node: node for a queue. */

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

/** Queue: chained-together nodes where you can
 *  remove from the front or add to the back. */

class Queue {
  constructor() {
    this.first = null;
    this.last = null;
    this.size = 0;
  }

  /** enqueue(val): add new value to end of the queue. Returns undefined. */

  enqueue(val) {
    let newNode=new Node(val)

    if(!this.first){
      this.first=newNode
      this.last=newNode
    }
    else{
      this.last.next=newNode
      this.last=newNode
    }
    this.size ++
    return undefined
  }

  /** dequeue(): remove the node from the start of the queue
   * and return its value. Should throw an error if the queue is empty. */

  dequeue() {
    if(!this.first) throw new Error ("this queue is empty, cannot dequeue :) add something first!")
    let value=this.first.val

    if(this.size === 1){
      this.last=null
      this.first=null
      this.size --
      return value
    }
    this.first=this.first.next
    this.size --
    return value
  }

  /** peek(): return the value of the first node in the queue. */

  peek() {

    if(!this.first){
      console.log("this queue is currently empty")
      return undefined
    }

    return this.first.val

  }

  /** isEmpty(): return true if the queue is empty, otherwise false */

  isEmpty() {
     return this.size === 0;
  }
}

module.exports = Queue;
