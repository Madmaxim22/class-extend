import { Bowman } from '../Bowman.js';

test('We can check if the consumer called the class constructor', () => {
  const bowman = new Bowman('Tom');
  expect(bowman.name).toBe('Tom');
  expect(bowman.type).toBe('Bowman');
  expect(bowman.health).toBe(100);
  expect(bowman.level).toBe(1);
  expect(bowman.attack).toBe(25);
  expect(bowman.defence).toBe(25);
});

