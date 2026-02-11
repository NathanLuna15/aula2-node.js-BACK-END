function CalculoMedia(n1,n2,n3,n4){
    let nota1 = Number(n1)
    let nota2 = Number(n2)
    let nota3 = Number(n3)
    let nota4 = Number(n4)

    if(nota1 == "" || nota2 == "" || nota3 == "" || nota4 == ""){
        return false
    }else if(nota1<0 || nota2<0 || nota3<0 || nota4<0 || nota1>100 || nota2>100 || nota3>100 || nota4>100){
      return false
    }else{
        let media = (Number(nota1) + Number(nota2) + Number(nota3) + Number(nota4))/4
        return media
    }


}

module.exports ={
    CalculoMedia
}