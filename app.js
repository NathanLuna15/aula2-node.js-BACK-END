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
                    
                    if(nomeAluno == "" || nota1 == "" || nota2 == "" || nota3 == "" || nota4 == ""){
                        console.log("ERRO")
                    }
                    else if(nota1<0 || nota2<0 || nota3<0 || nota4<0 || nota1>100 || nota2>100 || nota3>100 || nota4>100){
                        console.log("ERRO")
                    }
                    //validação de numeros ou letras 
                    else if(isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || isNaN(nota4)){
                       console.log("Erro: somente numeros permitidos")
                    } 
                    else{
                        let media = (Number(nota1) + Number(nota2) + Number(nota3) + Number(nota4))/4
                        console.log(`o aluno ${nomeAluno} teve a media ${media.toFixed(2)}`)

                        if(media >= 70.0){
                            statusAluno = "APROVADO" 
                        }
                        else if(media >= 50.0 && media < 70){
                            statusAluno = "RECUPERAÇÃO" 
                        }
                        else if (media < 50.0){
                            statusAluno = "REPROVADO" 
                        }

                        console.log(`aluno ${nomeAluno}\n teve a media ${media.toFixed(2)}\n status aluno ${statusAluno}`)

                    }

                  
                })
            })
        })
    })                   
})


