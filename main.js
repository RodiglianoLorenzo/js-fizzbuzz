
//aprimao una for per aprire un ciclo che va da 1 a 100 
//gli operatori che ci servono saranno (let i, <= minore uguale, i++ e il contatore)
for (let i = 1; i <= 100; i++){
    //Apro un if che controlla se ci sono multipli di 3 e di 5 se si printa FizzBuzz
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    // Altrimenti apro un else if e controllo se ci sono i multipi di 3 se si printa Fizz
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    // Apro un altro else if e controllo se questa votla ci sono multipli di 5 se si prinat Buzz
    else if (i % 5 === 0){
        console.log("Buzz");
    } else{
     //faccio un console log per vedere se il risultato e tutto esatto 
      console.log(i);  
    }


}