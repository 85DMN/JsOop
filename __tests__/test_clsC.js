import  Character  from "../src/clsC";
const dataLst = [
    [{name: 1, type: 'Boverman'}, "Тип данных в имени не приемлем..."],
    [{name: [1,2], type: 'Boverman'}, "Тип данных в имени не приемлем..."],
    [{name: {}, type: 'Boverman'}, "Тип данных в имени не приемлем..."],
    [{name: 't', type: 'Boverman'},"Длина имени не допустима..."],
    [{name: 'tgh', type: 'Bov'},"Не соответсвует ни одному из типов..."],
    [{name: 'tghjkkll;kmlkl;;l;l', type: 'Boverman'},"Длина имени не допустима..."]
]

test.each(dataLst)
('.add(%o, %s)', (obj, err) => {
  expect(new Character(obj)).toThrow(expected);
});

/*const handler = test.each(dataLst)

handler('errors for uncorrect input data %s', (object, value) => {
    console.log(object,value)
    except(() => new Character(object)).toThrow(value)
})*/

test('test function levelUP',() => {
    const testCl = new Character({name:'bedMan', type: "Sworsdman"});
    testCl.health = 0
    expect(() => testCl.levelUp()).toThrow("Нельзя повысить уровень умершего...")

    testCl.health = 50;
    testCl.levelUp()
    const result = [testCl.health,testCl.attack,testCl.defence,testCl.level]
    expect(result).toEqual([100,48,12,2])

    testCl.levelUp()
    result = [testCl.health,testCl.attack,testCl.defence,testCl.level]
    expect(result).toEqual([100,57,14,3])
})

test('test function_damage',() => {
    const testDem = new Character({name:'Primton', type: "Magician"})
    testDem.damage(10)
    expect(testDem.health).toBe(94);

    testDem.damage(10)
    expect(testDem.health).toBe(88);

    testDem.damage(3)
    expect(testDem.health).toBe(87);
})