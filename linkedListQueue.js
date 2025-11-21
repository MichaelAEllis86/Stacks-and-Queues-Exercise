/** Node: node for a queue. */

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

/** LinkedList: chained together nodes. */

class LinkedList {
  constructor(vals = []) {
    this.head = null;
    this.tail = null;
    this.length = 0;

    for (let val of vals) this.push(val);
  }

  /** push(val): add new value to end of list. */
  // steps 1. make a new node 2. check if there is an existing head and or if this is the first value. IF so the head and the tail should be set to the first node

  push(val) {
    const newNode= new Node(val);
    if(!this.head){
      this.head=newNode
      this.tail=newNode
    }
    else{
      this.tail.next=newNode
      this.tail=newNode
    }
    this.length ++
    return undefined
    
  }

  /** unshift(val): add new value to start of list. */
  // Steps: 1. make a new node with the val

  unshift(val) {
    const newNode=new Node(val)
    if(!this.head){
      this.head=newNode
      this.tail=newNode
    }
    else{
      newNode.next=this.head
      this.head=newNode
    }
    this.length ++
    return undefined
  }

  /** pop(): return & remove last item. */
  // 1. go to the tail
  // 2. disconnect it 
  // 3. traverse to last node. 
  // 4. declare it as tail

  pop() {

    if(!this.head){
      throw new Error("cannot execute pop on empty list")
    }

    if (this.length === 1){
      let previousValue=this.head.val
      this.head=null
      this.tail=null
      this.length = 0;
      return previousValue
    }

    let currentNode=this.head
    let previousNode=null
    while(currentNode.next !== null){
      previousNode=currentNode
      currentNode=currentNode.next
    }
    previousNode.next=null
    this.tail=previousNode
    this.length--;
    
    return currentNode.val

  }

  /** shift(): return & remove first item. */

  shift() {

      if(!this.head){
      throw new Error("cannot execute shift on empty list")
    } 

    // if there is one element only we set head and tail to null indicating empty list. Then return the value of this.head
    if (this.length===1){
      let firstValue=this.head.val
      this.head=null
      this.tail=null
      this.length --
      return firstValue
    }

    // else we remove the head
    let FirstNode=this.head
    let newFirstNode=this.head.next
    this.head=newFirstNode
    this.length --

    return FirstNode.val

  }

  /** getAt(idx): get val at idx. */
  // 1. we need to figure out how far to traverse to get a given value


  getAt(idx) {
     
     if (idx < 0 || idx >= this.length) {
      throw new Error("idx is out of bounds for this list")
     }
    
    let indexesToTravel=idx; // this line just shows the amount of steps or traversal we need to do!
    let currentNode=this.head; // start from the firstnode

    if (idx === 0){ // idx 0 case, if idx 0 we return this.head.val small optimization, fn is still generally O(n)
      return this.head.val;
    }

    if(idx===this.length-1){ // last index case, last index = length of list - 1 if this is index we take value of tail another small optimization fn is still generally O(n)
      return this.tail.val;
    }

    while(indexesToTravel>0){
      currentNode=currentNode.next;
      indexesToTravel --;
    }

    return currentNode.val

  }

  /** setAt(idx, val): set val at idx to val */

  setAt(idx, val) {

     if (idx < 0 || idx >= this.length) {
      throw new Error("idx is out of bounds for this list")
     }
    
    let indexesToTravel=idx; // this line just shows the amount of steps or traversal we need to do!
    let currentNode=this.head; // start from the firstnode

    if (idx === 0){ // idx 0 case, if idx 0 we return this.head.val small optimization, fn is still generally O(n)
      this.head.val=val;
      return this.head.val
    }

    if(idx===this.length-1){ // last index case, last index = length of list - 1 if this is index we take value of tail another small optimization fn is still generally O(n)
      this.tail.val=val;
      return this.tail.val
    }

    while(indexesToTravel>0){
      currentNode=currentNode.next;
      indexesToTravel --;
    }

     currentNode.val=val
     return currentNode.val

  }

  /** insertAt(idx, val): add node w/val before idx. */

  insertAt(idx, val) {

     if (idx < 0 || idx > this.length) {
      throw new Error("idx is out of bounds for this list")
     }
     
     let indexesToTravel=idx -1
     let currentNode=this.head
     const newNode= new Node(val);

    //  to insert in front of the first idx
     if(idx === 0){
      newNode.next=currentNode
      this.head=newNode
      if (this.length === 0) this.tail = newNode; // empty list case, new node must become head and tail
      this.length++;
      return undefined
     }

    //  inserting in the middle 
     while(indexesToTravel > 0){
      currentNode=currentNode.next;
      indexesToTravel --;
     }
     newNode.next=currentNode.next
     currentNode.next=newNode

     if (newNode.next === null) {
      this.tail = newNode;  // inserted at end
      }
     this.length ++

     return undefined

  }

  /** removeAt(idx): return & remove item at idx, */

  removeAt(idx) {

      if (idx < 0 || idx >= this.length) {
      throw new Error("idx is out of bounds for this list")
     }

     let indexesToTravel=idx -1
     let currentNode=this.head
    //  first idx/remove at head, save the value of the head, set the new head to next val
     if(idx === 0){
      let headVal=this.head.val;
      this.head=this.head.next;
      this.length --;
       // If list is now empty, update tail too
      if (this.length === 0) {
        this.tail = null;
      }
      return headVal
     }
    //  last idx, save the value of the tail, set new tail to next val, new tail's next becomes null because it is new end
     if (idx===this.length - 1){
      let tailVal=this.tail.val
      //traverse to node before tail
      while(indexesToTravel>0){
        currentNode=currentNode.next;
        indexesToTravel--;
      }
      //disconnect current tail, set tail to the current node
      currentNode.next=null
      this.tail=currentNode
      this.length --

      return tailVal
     }
    //  middle indexes, save the value of the next index. set the next of the current node to one ahead of index target or .next.next
     while(indexesToTravel > 0){
      currentNode=currentNode.next;
      indexesToTravel --;
     }
     let idxValue=currentNode.next.val
     currentNode.next=currentNode.next.next
     this.length --
     return idxValue

  }

  /** average(): return an average of all values in the list */

  average() {

    let total=0
    let indexesToTravel=this.length
    let currentNode=this.head

    // handle empty list case
    if(this.length === 0){
      return 0
    }
    // handle other cases
    while(indexesToTravel > 0){
      total+=currentNode.val
      currentNode=currentNode.next;
      indexesToTravel --;
    }

    let avg=total/this.length
    return avg
    
  }
}

/** Queue: chained-together nodes where you can
 *  remove from the front or add to the back. */

class Queue {
  constructor(vals=[]) {
    this.data=new LinkedList(vals)
  }

  /** enqueue(val): add new value to end of the queue. Returns undefined. */

  enqueue(val) {
    this.data.push(val)
    return undefined
  }

  /** dequeue(): remove the node from the start of the queue
   * and return its value. Should throw an error if the queue is empty. */

  dequeue() {
    if(this.isEmpty) throw new Error ("que is empty cannot dequeue")
     return this.data.shift()
   
  }

  /** peek(): return the value of the first node in the queue. */

  peek() {
    if (this.isEmpty()) return undefined;
    return this.data.head.val;

  }

  /** isEmpty(): return true if the queue is empty, otherwise false */

  isEmpty() {
    return this.data.length === 0;

  }
}

module.exports = Queue;