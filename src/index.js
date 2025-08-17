import { Bowman } from './js/Bowman.js';
import { Swordsman } from './js/Swordsman.js';
import { Magician } from './js/Magician.js';
import { Daemon } from './js/Daemon.js';

import { Undead } from './js/Undead.js';
import { Zombie } from './js/Zombie.js';

const tom = new Bowman('Tom');
console.log(tom);
const kevin = new Swordsman('Kevin');
console.log(kevin);
const lui = new Magician('Lui');
console.log(lui);
const alfred = new Daemon('Alfred');
console.log(alfred);
const timmy = new Undead('Timmy');
console.log(timmy);
const ted = new Zombie('Ted');
console.log(ted);
