export default class Character {
    constructor(name,type){
        const types = ['Bowman', 'Swordsman','Magician', 'Daemon', 'Undead', 'Zombie']; 
        //console.log(typeof z)      
        if (name.length<2 || name.length>10){
            throw new Error('Имя должно содержать от 2 до 10 символов');                     
        } else { 
            this.name = name;
        }
        
        if (!types.includes(type)){
            throw new Error('Неизвестное существо');
        } else {
            this.type = type;
        }
        this.health = 100;
        this.level = 1;

        this.attack = undefined;
        this.defence = undefined;
    }
    
    levelUp(){
        if (this.health != 0) {
            this.health = 100;
            this.attack = Math.floor(this.attack * 1.2);
            this.defence = Math.floor(this.defence * 1.2);
            this.level += 1;
        } else {
            throw new Error('Нельзя повысить уровень умершего...');
                        
        };
    };

    damage(points){ 
        if (this.health >= 0) {
            this.health -= Math.ceil(points * (1 - this.defence / 100));
        }        
    };
}