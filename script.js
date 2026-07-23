const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let ersteZahl = "";
let zweiteZahl = "";
let operator = "";
let eingabe = ""; 

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        let value = button.innerText;

        // Alles löschen
        if(value == "C"){
            display.value = "";

            ersteZahl = "";
            zweiteZahl = "";
            operator = "";
            eingabe = "";
        }
        // Operator gedrückt
        else if(value == "+" || value == "-" || value == "*" || value == "/"){
            ersteZahl = eingabe;
            operator = value;

            //neue Eingabe für die zweite Zahl
            eingabe = "";
            display.value += value;
        }
        // Gleichheitszeichen
        else if(value == "="){
            zweiteZahl = eingabe; 

            let zahl1 = Number(ersteZahl);
            let zahl2 = Number(zweiteZahl);

            let ergebnis;

            if(operator == "+"){
                ergebnis = zahl1 + zahl2;
            }
            else if(operator == "-"){
                ergebnis = zahl1 - zahl2;
            }
            else if(operator == "*"){
                ergebnis = zahl1 * zahl2;
            }
            else if(operator == "/"){
                if(zahl2 == 0){
                    ergebnis = "Error"; 
                }else{
                    ergebnis = zahl1 / zahl2;
                }  
            }

            display.value = ergebnis;

            // Ergebnis für weiteres Rechnen speichern 
            eingabe = ergebnis;
            ersteZahl = ergebnis;
        }
        // Zahlen eingeben
        else{
            eingabe += value;
            display.value = eingabe;
        }
    });
});