import { Daemon } from '../Daemon.js';

test('We can check if the consumer called the class constructor', () => {
  const daemon = new Daemon('Tom');
  expect(daemon.name).toBe('Tom');
  expect(daemon.type).toBe('Daemon');
  expect(daemon.health).toBe(100);
  expect(daemon.level).toBe(1);
  expect(daemon.attack).toBe(10);
  expect(daemon.defence).toBe(40);
});
