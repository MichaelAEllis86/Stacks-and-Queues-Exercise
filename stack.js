/** Node: node for a stack. */

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

/** Stack: chained-together nodes where you can
 *  remove from the top or add to the top.  */

class Stack {
  constructor() {
    this.first = null;
    this.last = null;
    this.size = 0;
  }

  /** push(val): add new value to end of the stack. Returns undefined. we will push and pop from front of the chain */

  push(val) {
    let newNode=new Node (val)

    //if empty stack
    if(!this.first){
      this.first = newNode;
      this.last= newNode;
    }
    else{
      // insert at the front
      newNode.next=this.first;
      this.first=newNode;
    }
    this.size ++;
    return undefined;

  }

  /** pop(): remove the node from the top of the stack aka front of data structure/chain
   * and return its value. Should throw an error if the stack is empty. */

  pop() {
    if(!this.first) throw new Error ("this stack is empty, cannot pop :) add something first!")
    
      let value=this.first.val

    if(this.size === 1){
      this.last=null;
      this.first=null;
      this.size --;
      return value;
    }
    this.first=this.first.next;
    this.size--;
    return value;
  }

  /** peek(): return the value of the first node in the stack. */

  peek() {

     if(!this.first){
      console.log("this stack is currently empty")
      return undefined
    }

    return this.first.val

  }

  /** isEmpty(): return true if the stack is empty, otherwise false */

  isEmpty() {
    return this.size === 0;
  }
}

module.exports = Stack;
