import Undead from "../src/Undead";

test('Корректность создания объекта', () => {
    const dUndead = new Undead('Undead')
    const correct = {
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: 'Undead',
        type: 'Undead',
    };
    expect(dUndead).toEqual(correct)
})

test('Корректность работы levelUp', () => {
    const bower = new Undead("Undead")
    bower.health = 0;
    expect(() => bower.levelUp()).toThrow('Нельзя повысить уровень умершего...')  

    bower.health = 20;
    bower.levelUp();
    const result = {
        attack: 30,
        defence: 30,
        health: 100,
        level: 2,
        name: 'Undead',
        type: 'Undead',
    }
    expect(bower).toEqual(result) 
})

test("Корректность работы метода damage", () => {
    const bower = new Undead("Undead")
    bower.damage(5)
    const result = {
        attack: 25,
        defence: 25,
        health: 96,
        level: 1,
        name: 'Undead',
        type: 'Undead',
    }
    expect(bower).toEqual(result) 

    bower.damage(5)
    const resultz = {
        attack: 25,
        defence: 25,
        health: 92,
        level: 1,
        name: 'Undead',
        type: 'Undead',
    }
    expect(bower).toEqual(resultz)
})