const invetario = {
    "eletronicos":{
        "P001": {nome: "laptop", preco:3000, estoque:15},
        "P002": {nome: "smartphone", preco:1500, estoque:30},
    },
    "roupas":{
        "P003": {nome: "camiseta", preco:100, estoque:50},
        "P004": {nome: "jaqueta", preco:250, estoque:20},
    }
}

const produto = "P001";
console.log(invetario.eletronicos[produto].preco);