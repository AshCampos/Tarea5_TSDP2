import { Node } from "./node";

class Stack {
  head: Node | null;
  tail: Node | null;

  constructor() {
    this.head = null;
    this.tail = null;
  }

  //Agregar elemento a la pila 
  push(value: number ): void{
    const nodoNuevo = new Node(value);
    if(this.head === null){
      this.head = nodoNuevo;  
      this.tail = nodoNuevo; 
    } else {
      //Nuevo nodo apunta al anterior que era el ultimo y se convierte en la nueva cabeza 
      nodoNuevo.next = this.head;
      this.head = nodoNuevo;
    }
  }

  pop(): number | null {
    if (this.head === null){
      return null;
    }
    //Se guarda el valor de la cabeza en value y se mueve el tope al nodo siguiente
    const value = this.head.value;
    this.head = this.head.next;

     // tail se queda en nulo cuando la pila está vacia
    if (this.head === null){
      this.tail = null;
    }
    return value 

  }

  // Listar elementos de la pila
  list(): number[] {
    let resultado: number[] = [];
    let current = this.head;
    while (current) {
      resultado.push(current.value);
      current = current.next;
    }
    return resultado;
  }
  
}

const pila = new Stack();
pila.push(15);
pila.push(89);
pila.push(5);
pila.push(10);

console.log("Pila: ", pila.list());
console.log("Elemento eliminado usando pop: ", pila.pop());
console.log("Pila final:", pila.list());
