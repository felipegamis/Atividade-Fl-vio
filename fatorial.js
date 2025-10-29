var num = +prompt("Digite um número para ver o fatorial dele");

function fatorial (numeroQueAPessoaDigitou){
     let numeroFatorial = 1;

     for(let i = numeroQueAPessoaDigitou; i>=1; i--){
        numeroFatorial*=i
     }
     return numeroFatorial;
}

document.write(fatorial(num));







