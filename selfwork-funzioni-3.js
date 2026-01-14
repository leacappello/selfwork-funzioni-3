function contaCifre(numero) {
  // Controllo numero massimo
  if (numero > 9999) {
    console.log('Numero troppo grande');
    return;
  }

  // Conversione in stringa per contare le cifre
  let cifre = numero.toString().length;

  console.log('Il numero è formato da ' + cifre + ' cifre');
}

// Esempi di chiamata
contaCifre(9);       // 1 cifra
contaCifre(99);      // 2 cifre
contaCifre(12000);   // Numero troppo grande
