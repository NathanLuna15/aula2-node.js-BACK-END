const readline = require ("readline")

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout     
})

// Entrada de dados do nome
entradaDeDados.question("digite o nome do aluno: ", function(nome){
    // Recebe o nome do aluno
    let nomeAluno = nome 
    //entrada de dados da nota 1
    entradaDeDados.question("digite a nota 1: ", function(valor1){
        let nota1 = valor1 
        //entrada de dados da nota 2
        entradaDeDados.question("digite a nota 2: ", function(valor2){
            let nota2 = valor2 
            //entrada de dados da nota 3
            entradaDeDados.question("digite a nota 3: ", function(valor3){
                let nota3 = valor3 
                //entrada de dados da nota 4
                entradaDeDados.question("digite a nota 4: ", function(valor4){
                    let nota4 = valor4 
                    
                    
                    
                        let calculos = require("./modulo/calculo.js")

                        let media = calculos.CalculoMedia(nota1, nota2, nota3, nota4)

                        console.log(media)
                     

                    

                  
                })
            })
        })
    })                   
})


