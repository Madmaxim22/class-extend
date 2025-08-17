import { Character } from '../Character.js';
import { Bowman } from '../Bowman.js';

test('We can check if the consumer called the constructor name.length > 10 throw Error', () => {
  expect(() => {
    new Character('Tom', 'Bowman', 100, 1, 25, 25);
  }).toThrow('The creation of the Character class is prohibited');
});

test('We can check if the consumer called the constructor name.length = 0 throw Error', () => {
  expect(() => {
    new Bowman('');
  }).toThrow(
    'Invalid type: , must be string and the length should be from 2 to 10'
  );
});

test('We can check if the consumer called the constructor name.length < 2 throw Error', () => {
  expect(() => {
    new Bowman('T');
  }).toThrow(
    'Invalid type: T, must be string and the length should be from 2 to 10'
  );
});

test('We can check if the consumer called the constructor name.length > 10 throw Error', () => {
  expect(() => {
    new Bowman('TomasEdison');
  }).toThrow(
    'Invalid type: TomasEdison, must be string and the length should be from 2 to 10'
  );
});

test('We can check set type if type = string', () => {
  const bowman = new Bowman('Tom');
  expect(() => {
    bowman.type = 'String';
  }).toThrow();
});

test('We can check set health if health = string', () => {
  const bowman = new Bowman('Tom');
  expect(() => {
    bowman.health = 'String';
  }).toThrow('Invalid type: String, must be number');
});

test('We can check set level if level = string', () => {
  const bowman = new Bowman('Tom');
  expect(() => {
    bowman.level = 'String';
  }).toThrow('Invalid type: String, must be number');
});

test('We can check set attack if attack = string', () => {
  const bowman = new Bowman('Tom');
  expect(() => {
    bowman.attack = 'String';
  }).toThrow('Invalid type: String, must be number');
});

test('We can check set defence if defence = string', () => {
  const bowman = new Bowman('Tom');
  expect(() => {
    bowman.defence = 'String';
  }).toThrow('Invalid type: String, must be number');
});

test('We can check levelUp', () => {
  const bowman = new Bowman('Tom');
  bowman.levelUp();
  expect(bowman.level).toBe(2);
  expect(bowman.attack).toBe(30);
  expect(bowman.defence).toBe(30);
  expect(bowman.health).toBe(100);
});

test('We can check levelUp if health = 0', () => {
  const bowman = new Bowman('Tom');
  bowman.health = 0;
  expect(() => {
    bowman.levelUp();
  }).toThrow('You can\'t raise the level of the deceased');
});

test('We can check damage', () => {
  const bowman = new Bowman('Tom');
  bowman.damage(10);
  expect(bowman.health).toBe(92.5);
});

test('We can check damage if health < 0', () => {
  const bowman = new Bowman('Tom');
  bowman.health = -10;
  expect(() => {
    bowman.damage(10);
  }).toThrow('You can\'t raise the level of the deceased');
});