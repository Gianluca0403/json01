const personagens = {
    "guerreiro": {ataque: 50, defesa: 30},
    "mago": {ataque: 70, defesa: 10},
    "arqueiro": {ataque: 60, defesa: 20}

}
function exibirAtributos(personagem){

    if(personagens[personagem]){
        console.log(`${personagem.charAt(0).toUpperCase() + personagem.slice(1)}`)
        console.log(`Ataque: ${personagens[personagem].ataque}`);
        console.log(`Defesa: ${personagens[personagem].defesa}`);

    }else{  

        console.log(`Personagem "${personagem}" nao encontrado `)
    }
}
exibirAtributos("mago")