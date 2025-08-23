

export class Character {

  constructor(
    public id: number,
    public name: string,
    public health: number,
    public attackPower: number
  ){}

  attack(target: Character): void{
    const damage = Math.floor(Math.random() * this.attackPower) + 1;
    target.health -= damage; 
    console.log(
      `${this.name} ataca a ${target.name} y le inflinge ${damage} puntos de daño`
    )
  }

  isAlive(): boolean {
    return this.health > 0
  }
}