import Daemon from "../src/Daemon";

test('Корректность создания объекта', () => {
    const daemon = new Daemon('Daemon')
    const correct = {
        attack: 10,
        defence: 40,
        health: 100,
        level: 1,
        name: 'Daemon',
        type: 'Daemon',
    };

    expect(daemon).toEqual(correct)
})

test('Корректность работы levelUp', () => {
    const daemon = new Daemon("Daemon")
    daemon.health = 0;
    expect(() => daemon.levelUp()).toThrow('Нельзя повысить уровень умершего...')  

    daemon.health = 20;
    daemon.levelUp();
    const result = {
        attack: 12,
        defence: 48,
        health: 100,
        level: 2,
        name: 'Daemon',
        type: 'Daemon',
    }
    expect(daemon).toEqual(result) 
})

test("Корректность работы метода damage", () => {
    const daemon = new Daemon("Daemon")
    daemon.damage(5)
    const result = {
        attack: 10,
        defence: 40,
        health: 97,
        level: 1,
        name: 'Daemon',
        type: 'Daemon',
    }
    expect(daemon).toEqual(result) 

    daemon.damage(5)
    const resultz = {
        attack: 10,
        defence: 40,
        health: 94,
        level: 1,
        name: 'Daemon',
        type: 'Daemon',
    }
    expect(daemon).toEqual(resultz)
})