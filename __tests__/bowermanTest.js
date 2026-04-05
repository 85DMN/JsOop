import Bowerman from "../src/Bowerman";

test('Корректность создания объекта', () => {
    const bowerman = new Bowerman('Bowman')
    const correct = {
        attack: 25,
        defence: 25,
        health: 100,
        level: 1,
        name: 'Bowman',
        type: 'Bowman',
    };

    expect(bowerman).toEqual(correct)
})

test('Корректность работы levelUp', () => {
    const bower = new Bowerman("Bowman")
    bower.health = 0;
    expect(() => bower.levelUp()).toThrow('Нельзя повысить уровень умершего...')  
    bower.health = 20;
    bower.levelUp();
    const result = {
        attack: 30,
        defence: 30,
        health: 100,
        level: 2,
        name: 'Bowman',
        type: 'Bowman',
    }
    expect(bower).toEqual(result) 
})

test("Корректность работы метода damage", () => {
    const bowman = new Bowerman("Bowman")
    bowman.damage(5)
    const results = {
        attack: 25,
        defence: 25,
        health: 96,
        level: 1,
        name: 'Bowman',
        type: 'Bowman',
    }
    expect(bowman).toEqual(results) 
    bowman.damage(5)
    let resultz = {
        attack: 25,
        defence: 25,
        health: 92,
        level: 1,
        name: 'Bowman',
        type: 'Bowman',
    }
    expect(bowman).toEqual(resultz)

})