import Swordsman from "../src/Swordsman";

test('Корректность создания объекта', () => {
    const dswordsman = new Swordsman('Swordsman')
    const correct = {
        attack: 40,
        defence: 10,
        health: 100,
        level: 1,
        name: 'Swordsman',
        type: 'Swordsman',
    };
    expect(dswordsman).toEqual(correct)
})

test('Корректность работы levelUp', () => {
    const bower = new Swordsman("Swordsman")
    bower.health = 0;
    expect(() => bower.levelUp()).toThrow('Нельзя повысить уровень умершего...')  

    bower.health = 20;
    bower.levelUp();
    const result = {
        attack: 48,
        defence: 12,
        health: 100,
        level: 2,
        name: 'Swordsman',
        type: 'Swordsman',
    }
    expect(bower).toEqual(result) 
})

test("Корректность работы метода damage", () => {
    const bower = new Swordsman("Swordsman")
    bower.damage(5)
    const result = {
        attack: 40,
        defence: 10,
        health: 95,
        level: 1,
        name: 'Swordsman',
        type: 'Swordsman',
    }
    expect(bower).toEqual(result) 

    bower.damage(5)
    const resultz = {
        attack: 40,
        defence: 10,
        health: 90,
        level: 1,
        name: 'Swordsman',
        type: 'Swordsman',
    }
    expect(bower).toEqual(resultz)
})