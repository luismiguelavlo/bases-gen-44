import type { Character } from "./character.js";
import type { Logger } from "./logger.js";


export class Battle {
  constructor(private logger: Logger) {}

  battle(attacker: Character, defender: Character): void {
    while(attacker.isAlive() &&  defender.isAlive()){
      this.logger.log(`${attacker.name} ataca a ${defender.name}`);

      attacker.attack(defender)

      if(!defender.isAlive()){
        this.logger.log(`${defender.name} ha muerto.!`)
        break;
      }else {
        this.logger.log(
          `${defender.name} tiene ${defender.health} puntos de vida restantes`
        )
      }
      
      [attacker, defender] = [defender, attacker]
    }
  }
}