
/*
//* Paso 1: Crear criminales y detectives
//? Queremos una ciudad llena de personajes criminales y detectives

abstract class Persona {
  constructor(public nombre: string){}

  abstract presentarse(): void;
}

class Criminal extends Persona {
  constructor(public nivelDePeligro: number, nombre: string){
   super(nombre)
  }

  presentarse(){
    console.log(`Soy ${this.nombre}, un criminal de nivel ${this.nivelDePeligro}`)
  }

  cometerDelito(){
    console.log(`${this.nombre} está cometiendo un delito...`)
  }
}

class Detective extends Persona {
  rango: string

  constructor(rango: string, nombre: string){
    super(nombre)
    this.rango = rango
  }

  presentarse(){
    console.log(`Soy el detective ${this.nombre}, rango ${this.rango}`)
  }

  investigar(criminal: Criminal){
    console.log(`${this.nombre} esta investigando a ${criminal.nombre}`)
  }
}



//* Paso 2: Definir los Casos
//? Cada caso policial debe investigarse. Usamos clases abstractas y herencia.

abstract class Caso {
  constructor(
    public titulo: string,
    public criminal: Criminal
  ){}

  abstract resolver(detective: Detective): void;
}

class CasoRobo extends Caso {
  resolver(detective: Detective){
    console.log(`🔎 Caso: ${this.titulo}`)
    detective.investigar(this.criminal)
    console.log(`${this.criminal.nombre} robó un banco, pero ${detective.nombre} lo atrapó.`)
  }
}

class CasoAsesinato extends Caso {
  resolver(detective: Detective): void {
    console.log(`🔎 Caso: ${this.titulo}`)
    detective.investigar(this.criminal)
    console.log(`${detective.nombre} descubrió pruebas contra ${this.criminal.nombre}, Caso resuelto.`)
  }
}


//* Pruebas y Evidencias
//? Un caso sin evidencias no puede cerrarse.

interface Evidencia {
  descripcion: string;
  mostrar(): void;
}

class Huella implements Evidencia {
  constructor(public descripcion: string){}

  mostrar(){
    console.log(`👣 Huella encontrada ${this.descripcion}`)
  }
}

class VideoVigilancia implements Evidencia {
  constructor(public descripcion: string){}

  mostrar(): void {
    console.log(`📹 Video de vigilancia: ${this.descripcion}`);
  }
}
//Paso 4: Resolver casos con Evidencias

class CasoConEvidencias extends Caso {
  evidencias: Evidencia[] = []

  agregarEvidencia(e: Evidencia){
    this.evidencias.push(e)
  }

  resolver(detective: Detective){
    console.log(`🔎 Caso: ${this.titulo}`)
    detective.investigar(this.criminal)
    
    if(this.evidencias.length === 0){
      console.log(`❌ ${detective.nombre} no tiene pruebas suficientes contra ${this.criminal.nombre}`);
    }else{
      console.log(`✅ ${detective.nombre} resuelve el caso con ${this.evidencias.length} evidencias`);
      this.evidencias.forEach(e => e.mostrar())
    }
  }
}

//crear criminales
const c1 = new Criminal(4, "El sombrio")
const c2 = new Criminal(5, "La viuda negra")

//crear los detectives
const d1 = new Detective("Inspector", "Ramirez")
const d2 = new Detective("Subinspector", "Martinez")

const casoRobo = new CasoRobo("Robo en el museo nacional", c1)
const casoAsesinato = new CasoConEvidencias("Asesinato en el hotel", c2)

casoAsesinato.agregarEvidencia(new Huella("Huella en la habitación"))
casoAsesinato.agregarEvidencia(new Huella("Huella en la la cama"))
casoAsesinato.agregarEvidencia(new VideoVigilancia("Video muestra al sospechoso saliendo del hotel"))

casoRobo.resolver(d1)
casoAsesinato.resolver(d2)*/