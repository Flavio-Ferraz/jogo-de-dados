let randomNumber1 = Math.floor(Math.random()*6)+1
let randomNumber2 = Math.floor(Math.random()*6)+1
let randomImageSource1 = './imagens-projeto-dados/images/'+'dice'+randomNumber1+'.png'
let randomImageSource2 = './imagens-projeto-dados/images/'+'dice'+randomNumber2+'.png'
let image1 = document.querySelectorAll('img')[0]
let image2 = document.querySelectorAll('img')[1]
let resultado = document.querySelector('h1')

image1.setAttribute('src', randomImageSource1)
image2.setAttribute('src', randomImageSource2)

if(randomNumber1 > randomNumber2){
    resultado.innerHTML ='🏆O jogador 1 venceu!'
}else if(randomNumber1 < randomNumber2){
    resultado.innerHTML ='O jogador 2 venceu!🏆'
}else{
    resultado.innerHTML ='Deu empate!'
}

document.querySelector('button').addEventListener('click', function(){
    location.reload();
})