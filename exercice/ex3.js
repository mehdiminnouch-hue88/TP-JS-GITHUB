let notes = [12, 8 , 15 ,10 , 7 ];
let somme = 0;
for (let note of notes) {
    somme += note;
}
let moyenne = somme / notes.length;

let meilleureNote = Math.max(...notes);

let admisCount = 0;
for (let note of notes) {
    if (note >= 10) {
        admisCount++;
    }
}

console.log("Moyenne: " + moyenne);
console.log("Meilleure note: " + meilleureNote);
console.log("Nombre d'admis: " + admisCount);