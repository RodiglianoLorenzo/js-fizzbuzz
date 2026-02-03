
//aprimao una for per aprire un ciclo che va da 1 a 100 
//gli operatori che ci servono saranno (let i, <= minore uguale, i++ e il contotore)
for (let i = 1; i <= 100; i++){
// apro il primo if e chiedo se ci sono multipli di 3 se si stampa fizz 
    if (i % 3 === 0) {
        console.log("Fizz");
// apro un altro if e chiedo se ci sono multipli di 5 se si stampa Buzz
    }
    else if (i % 5 === 0){
        console.log("Buzz");
    }
// apro un altro if e chiedo se ci sono multipli di 3 e di 5 se si stampa FizzBuzz
    else if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
        
    } else{
     //faccio un console log per vedere se il risultato e tutto esatto 
      console.log(i);  
    }


}