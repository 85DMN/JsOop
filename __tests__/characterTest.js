import Character from "../src/Character";

test("Ошибка в name",() => {
    expect(() => new Character('Z', 'Bowerman')).toThrow("Имя должно содержать от 2 до 10 символов");
})

test("Ошибка в типе",() => {
    expect(() => new Character('Ned', 'Mag')).toThrow("Неизвестное существо");
})

test('Объект создается корректно',() => {
    const wariant = new Character('Vlad', 'Swordsman')
    const correctV = {
        attack: undefined,
        defence: undefined,
        health: 100,
        level: 1,
        name: 'Vlad',
        type: 'Swordsman',
    };
    expect(wariant).toEqual(correctV)
})