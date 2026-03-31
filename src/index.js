import Characrer from './clsC';

const Boverman = new Characrer({ name: '32', type:'Magician' });

console.log(Boverman,'1__');

Boverman.level = 10;
Boverman.levelUp();

console.log(Boverman,'__2');

Boverman.damage(10);

console.log(Boverman,'_3_');



