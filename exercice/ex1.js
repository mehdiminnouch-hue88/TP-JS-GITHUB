function infosEtudiant(nom, note) {
    if (note >=10) {
        return nom + ":" + note + " /20 -> Admis";
    } else {
        return nom + ":" + note + " /20 -> Ajourné";
    }
    
}
//Tester la fonction comme suit :
console.log(infosEtudiant("ali",15));
console.log(infosEtudiant("mehdi",16));
console.log(infosEtudiant("meryame",8));