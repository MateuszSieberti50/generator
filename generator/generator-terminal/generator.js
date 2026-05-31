// === GENERATOR HASŁA - Node.js (terminal) ===

var readline = require("readline");
var crypto = require("crypto");

var WIELKIE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var MALE    = "abcdefghijklmnopqrstuvwxyz";
var CYFRY   = "0123456789";
var ZNAKI   = "!@#$%^&*()-_=+[]{}|;:,.<>?";

function generujHaslo(dlugosc, wielkie, male, cyfry, znaki) {
  var pula = "";
  if (wielkie) pula += WIELKIE;
  if (male)    pula += MALE;
  if (cyfry)   pula += CYFRY;
  if (znaki)   pula += ZNAKI;

  if (pula === "") {
    console.log("Błąd: wybierz przynajmniej jeden rodzaj znaków!");
    return null;
  }

  var haslo = "";
  for (var i = 0; i < dlugosc; i++) {
    var losowy = crypto.randomInt(0, pula.length);
    haslo += pula[losowy];
  }
  return haslo;
}

var rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function pytaj(pytanie) {
  return new Promise(function(resolve) {
    rl.question(pytanie, function(odpowiedz) {
      resolve(odpowiedz.trim());
    });
  });
}

async function main() {
  console.log("\n=== GENERATOR HASŁA ===\n");

  var dlugoscOdp = await pytaj("Długość hasła (domyślnie 12): ");
  var dlugosc = parseInt(dlugoscOdp) || 12;

  var wielkie = (await pytaj("Wielkie litery A-Z? (t/n, domyślnie t): ")) !== "n";
  var male    = (await pytaj("Małe litery a-z?  (t/n, domyślnie t): ")) !== "n";
  var cyfry   = (await pytaj("Cyfry 0-9?        (t/n, domyślnie t): ")) !== "n";
  var znaki   = (await pytaj("Znaki specjalne?  (t/n, domyślnie n): ")) === "t";

  var haslo = generujHaslo(dlugosc, wielkie, male, cyfry, znaki);

  if (haslo) {
    console.log("\n✔ Twoje hasło: " + haslo + "\n");
  }

  rl.close();
}

main();
