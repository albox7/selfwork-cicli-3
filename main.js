

let scelta;

while (true) {

  scelta = prompt("Scegli il tipo di bevanda:\n 1 - Acqua \n 2 - Coca-Cola \n 3 - Birra");

  if (scelta == "1") {
    console.log("È stata selezionata l'acqua.");
    break;
  } else if (scelta == "2") {
    console.log("È stata selezionata la Coca-Cola.");
    break;
  } else if (scelta == "3") {
    console.log("È stata selezionata la birra.");
    break;
  }
}