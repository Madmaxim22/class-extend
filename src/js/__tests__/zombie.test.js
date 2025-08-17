import { Zombie } from '../Zombie.js';

test('We can check if the consumer called the class constructor', () => {
  const zombie = new Zombie('Tom');
  expect(zombie.name).toBe('Tom');
  expect(zombie.type).toBe('Zombie');
  expect(zombie.health).toBe(100);
  expect(zombie.level).toBe(1);
  expect(zombie.attack).toBe(40);
  expect(zombie.defence).toBe(10);
});
