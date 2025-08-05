const preco = {
    
    "banana":  2.5,
    "manga": 3.2,
    "laranja": 4.0
}
function buscarPreco(fruta){
    if(preco[fruta]){
        console.log(`O preco da ${fruta} é R$ ${preco[fruta].toFixed(2)}`)
    }else{
        console.log(`Nao temos o preco da ${fruta} `)
    }
}
buscarPreco("laranja")