import { Node } from "./node";

class Queue {
  head: Node | null;
  tail: Node | null;

  constructor() {
    this.head = null;
    this.tail = null;
  }
// encolar
  enqueue(value: number) : void {
    const nuevoNodo = new Node(value);
    if (!this.head) {          // Preguntamos si la cola está vacia 
      this.head = nuevoNodo;  //agregamos primer nodo
      this.tail = nuevoNodo;
    } else {                   
      this.tail!.next = nuevoNodo;
      this.tail = nuevoNodo;
    }
  }   
  //desencolar
  dequeue(): Node {
      if (!this.head) return null;  // Cola vacía devuelve null 
    const eliminarNodo = this.head; // eliminamos y actualizamos 
    this.head = this.head.next;
    if (!this.head) {             
      this.tail = null;
    }
    eliminarNodo.next = null;      
    return eliminarNodo;
  }
   
  //recorremos la cola
  list(): void {
    let current = this.head; 
    while (current) {   // Mientras el actual no sea nulo, se imprime el nodo actual y se mueve al siguiente
      console.log(current.value);
      current = current.next;
    }
  }
}


const cola = new Queue();
cola.enqueue(80);
cola.enqueue(56);
cola.enqueue(47);
cola.enqueue(100)

console.log("Cola:", cola.list());
console.log("Elemento eliminado usando dequeue:", cola.dequeue());
console.log("Cola después de un dequeue: ", cola.list());


