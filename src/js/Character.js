const validTypes = [
  'Bowman',
  'Swordsman',
  'Magician',
  'Daemon',
  'Undead',
  'Zombie',
];

export class Character {
  #name;
  #type;
  #health;
  #level;
  #attack;
  #defence;

  constructor(name, type, health, level, attack, defence) {
    if (new.target.name != 'Character') {
      this.name = name;
      this.type = type;
      this.health = health;
      this.level = level;
      this.attack = attack;
      this.defence = defence;
    } else {
      throw new Error('The creation of the Character class is prohibited');
    }
  }

  set name(value) {
    if (value.length > 1 && value.length < 11 && typeof value === 'string') {
      this.#name = value;
    } else {
      throw new Error(
        `Invalid type: ${value}, must be string and the length should be from 2 to 10`
      );
    }
  }

  set type(value) {
    if (validTypes.includes(value)) {
      this.#type = value;
    } else {
      throw new Error(
        `Invalid type: ${value}. Must be one of: ${validTypes.join(', ')}`
      );
    }
  }

  set health(value) {
    if (typeof value === 'number') {
      this.#health = value;
    } else {
      throw new Error(`Invalid type: ${value}, must be number`);
    }
  }

  set level(value) {
    if (typeof value === 'number') {
      this.#level = value;
    } else {
      throw new Error(`Invalid type: ${value}, must be number`);
    }
  }

  set attack(value) {
    if (typeof value === 'number') {
      this.#attack = value;
    } else {
      throw new Error(`Invalid type: ${value}, must be number`);
    }
  }

  set defence(value) {
    if (typeof value === 'number') {
      this.#defence = value;
    } else {
      throw new Error(`Invalid type: ${value}, must be number`);
    }
  }

  get name() {
    return this.#name;
  }

  get type() {
    return this.#type;
  }

  get health() {
    return this.#health;
  }

  get level() {
    return this.#level;
  }

  get attack() {
    return this.#attack;
  }

  get defence() {
    return this.#defence;
  }

  levelUp() {
    if(this.health === 0) {
      throw new Error('You can\'t raise the level of the deceased');
    }
    this.level++;
    this.attack += (this.attack / 100) * 20;
    this.defence += (this.defence / 100) * 20;
    this.health = 100;
  }

  damage(points) {
    if(this.health < 0) {
      throw new Error('You can\'t raise the level of the deceased');
    }
    this.health -= points * (1 - this.defence / 100);
  }
}
