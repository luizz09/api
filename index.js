const Usuario = require(`./models/Usuario`)

fetch(`https://dummyjson.com/users`)
.then(res => res.json())
.then(dados =>{
    // 1
    // let usuario = dados.users[1].firstName; primeiro teste

    // 2
    // let usuario = new Usuario()
    // usuario.id = dados.users[2].id
    // usuario.nome = dados.users[2].firstName
    // usuario.email = dados.users[2].email
    // console.log(usuario)

    // 3
    // for(i = 0; i < 30; i++){
    //     console.log(dados.users[i].firstName)
    // }

    dados.users.forEach(e =>{
        console.log(e.firstName)
    })
})
.catch((err)=>{
    console.log(`Erro`, err)
})