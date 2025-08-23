
import { Battle } from "./battle";
import { Character } from "./character";
import { Logger } from "./logger";


const logger = new Logger()
const battle = new Battle(logger)

const hero = new Character(1, "shinta", 100, 20)
const orco = new Character(2, "Orco", 150, 13)

battle.battle(hero, orco)
