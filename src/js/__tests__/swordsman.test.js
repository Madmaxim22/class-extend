import { Swordsman } from '../Swordsman.js';

test('We can check if the consumer called the class constructor', () => {
  const swordsman = new Swordsman('Tom');
  expect(swordsman.name).toBe('Tom');
  expect(swordsman.type).toBe('Swordsman');
  expect(swordsman.health).toBe(100);
  expect(swordsman.level).toBe(1);
  expect(swordsman.attack).toBe(40);
  expect(swordsman.defence).toBe(10);
});
