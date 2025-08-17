import { Magician } from '../Magician.js';

test('We can check if the consumer called the class constructor', () => {
  const magician = new Magician('Tom');
  expect(magician.name).toBe('Tom');
  expect(magician.type).toBe('Magician');
  expect(magician.health).toBe(100);
  expect(magician.level).toBe(1);
  expect(magician.attack).toBe(10);
  expect(magician.defence).toBe(40);
});