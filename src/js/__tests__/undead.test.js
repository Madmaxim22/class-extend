import { Undead } from '../Undead.js';

test('We can check if the consumer called the class constructor', () => {
  const undead = new Undead('Tom');
  expect(undead.name).toBe('Tom');
  expect(undead.type).toBe('Undead');
  expect(undead.health).toBe(100);
  expect(undead.level).toBe(1);
  expect(undead.attack).toBe(25);
  expect(undead.defence).toBe(25);
});
