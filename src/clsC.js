export default class Character {
    constructor(z){
        const vatr = ['Boverman', 'Swordsman','Magician', 'Daemon', 'Undead', 'Zombie'];        
        if (typeof z.name === 'string'){//проверка типа данных
            if (z.name.length>1 && z.name.length<11) {//проверка количества символов
                this.name = z.name;
                if (vatr.indexOf(z.type) != -1){
                    this.type = vatr[vatr.indexOf(z.type)];  
                    this.allCharact(vatr.indexOf(z.type));                   
                } else {                         
                    throw new Error("Не соответсвует ни одному из типов...");                     
                };
            } else { 
                throw new Error("Длина имени не допустима...");
            }
        } else { 
            throw new Error("Тип данных в имени не приемлем...");
        };
    }

    allCharact(numList){
        const atacks = [25, 40, 10, 25, 40, 10];
        const defences = [25, 10, 40, 25, 10, 40];

        this.health = 100;
        this.level = 1;
        this.attack = atacks[numList];
        this.defence = defences[numList]; 
    }

    levelUp(){
        if (this.health != 0){
            this.health = 100;
            this.attack = Math.floor(this.attack * 1.2);
            this.defence = Math.floor(this.defence * 1.2);
            this.level += 1;
        } else {
            throw new Error("Нельзя повысить уровень умершего...");                        
        };
    };

    damage(points){ 
        if (this.health >= 0) {
            this.health -= Math.floor(points * (1 - this.defence / 100));
        }        
    };
};
