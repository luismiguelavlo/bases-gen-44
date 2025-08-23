//* Tipos de datos básico

let vida: number = 100;
let nombreJugador: string = "Samus Aran";
let estaVivo: boolean = true;

//* Arrays y Tuplas
let armas: string[] = ["Pistola Láser", "Escopeta", "Lanzallamas"];
let posicion: [number, number] = [10, 20]

//* Enums

enum Dificultad {
  Facil,
  Normal,
  Dificil,
  Pesadilla
}

let nivel: Dificultad = Dificultad.Dificil

// Funciones
function atacar(jugador: string, daño: number){
  return `${jugador} realiza un ataque y causa ${daño} puntos de vida`
}

console.log(atacar("shinta", 10))

//crear una funcion curar que reciba la vida actual y la cantidad de curación y retorne la vida nueva

//objetos

interface Personaje {
  nombre: string,
  vida: number,
  arma?: string //interrogacion hace que sea opcional
}

let heroe: Personaje = {
  nombre: "Marcus",
  vida: 100,
  arma: "baston"
}

//Genéricos

function cofre<T>(item: T): T{
  return item
}

console.log(cofre("Espada magica"))
console.log(cofre(300))

type Enemigo = "Zombie" | "Alien" | "Robot"

let enemigo: Enemigo

enemigo = "Robot"

type Cordenada = [number, number]
let posicionJugador: Cordenada = [5, 10]


class Criminal {
  nombre: string;
  nivelDePeligro: number;

  constructor(nombre: string, nivelDePeligro: number){
    this.nombre = nombre;
    this.nivelDePeligro = nivelDePeligro
  }

  cometerDelito(){
    return `${this.nombre} ha cometido un delito. ${this.nivelDePeligro}`
  }
}

const criminal1 = new Criminal("Luis", 3)
const criminal2 = new Criminal("Armando", 5)

console.log(criminal1)
console.log(criminal2)

//Herencia

class Ladron extends Criminal {
  robar(){
    return `${this.nombre} ha robado un banco`
  }
}

class Asesino extends Criminal {
  asesinar(){
    return `${this.nombre} ha cometido un asesinato.`
  }
}

const ladron = new Ladron("Pepito", 4)
console.log(ladron.robar())

const asesino = new Asesino("Luis Miguel", 5)
console.log(asesino.asesinar())

//Polimorfismo

class CriminalPoli {
  nombre: string;

  constructor(nombre: string){
    this.nombre = nombre;
  }

  cometerDelito(){
    console.log(`${this.nombre} ha cometido un delito genérico`)
  }
}

class Hacker extends CriminalPoli {
  cometerDelito() {
    console.log(`${this.nombre} hackeó el sistema bancario.`)
  }
}

class Secuestrador extends CriminalPoli {
  cometerDelito(): void {
    console.log(`${this.nombre} ha secuestrado a un empresario.`);
  }
}

const secuestrador = new Secuestrador("luis")

secuestrador.cometerDelito()

//abstraccion

abstract class Caso {
  titulo: string;

  constructor(titulo: string){
    this.titulo = titulo;
  }

  abstract investigar(): void;

  cerrarCaso(){}
}

class CasoRobo extends Caso {
  investigar(): void {
    console.log(`Investigando el robo: ${this.titulo}`)
  }
}

interface Sospechoso {
  nombre: string
  darCoartada(): void;
}

class Testigo implements Sospechoso {
  nombre: string;
  constructor(nombre: string){
    this.nombre = nombre;
  }

  darCoartada(): void {
      console.log(`${this.nombre} dice:  "Yo estaba en otro lugar."`)
  }
}

//interfaces en clases

//inyección de dependencias