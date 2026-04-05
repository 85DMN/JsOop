import Magician from "../src/Magician";

test('Корректность создания объекта', () => {
    const magician = new Magician('Magician')
    const correct = {
        attack: 10,
        defence: 40,
        health: 100,
        level: 1,
        name: 'Magician',
        type: 'Magician',
    };

    expect(magician).toEqual(correct)
})

test('Корректность работы levelUp', () => {
    const zombie = new Magician("Magician")
    zombie.health = 0;
    expect(() => zombie.levelUp()).toThrow('Нельзя повысить уровень умершего...')  

    zombie.health = 20;
    zombie.levelUp();
    const result = {
        attack: 12,
        defence: 48,
        health: 100,
        level: 2,
        name: 'Magician',
        type: 'Magician',
    }
    expect(zombie).toEqual(result) 
})

test("Корректность работы метода damage", () => {
    const zombie = new Magician("Magician")
    zombie.damage(5)
    const result = {
        attack: 10,
        defence: 40,
        health: 97,
        level: 1,
        name: 'Magician',
        type: 'Magician',
    }
    expect(zombie).toEqual(result) 

    zombie.damage(5)
    const resultz = {
        attack: 10,
        defence: 40,
        health: 94,
        level: 1,
        name: 'Magician',
        type: 'Magician',
    }
    expect(zombie).toEqual(resultz)
})