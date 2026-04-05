import Zombie from "../src/Zombie";

test('Корректность создания объекта', () => {
    const dZombie = new Zombie('Zombie')
    const correct = {
        attack: 40,
        defence: 10,
        health: 100,
        level: 1,
        name: 'Zombie',
        type: 'Zombie',
    };
    expect(dZombie).toEqual(correct)
})

test('Корректность работы levelUp', () => {
    const zombie = new Zombie("Zombie")
    zombie.health = 0;
    expect(() => zombie.levelUp()).toThrow('Нельзя повысить уровень умершего...')  

    zombie.health = 20;
    zombie.levelUp();
    const result = {
        attack: 48,
        defence: 12,
        health: 100,
        level: 2,
        name: 'Zombie',
        type: 'Zombie',
    }
    expect(zombie).toEqual(result) 
})

test("Корректность работы метода damage", () => {
    const zombie = new Zombie("Zombie")
    zombie.damage(5)
    const result = {
        attack: 40,
        defence: 10,
        health: 95,
        level: 1,
        name: 'Zombie',
        type: 'Zombie',
    }
    expect(zombie).toEqual(result) 

    zombie.damage(5)
    const resultz = {
        attack: 40,
        defence: 10,
        health: 90,
        level: 1,
        name: 'Zombie',
        type: 'Zombie',
    }
    expect(zombie).toEqual(resultz)
})