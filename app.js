const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];

//Jeg ønsker ett nytt array av bare de billige itemsa i products arrayet. Da må jeg filterere ut alle de dyre! Den beste måten å gjøre det på er filter methoden.
//Jeg velger hvilken del av hvert key value pair jeg øsnker å fikle med, deretter setter jeg opp hva kravene skal være for å forbli i arrayet.
//Filter fungerer slik at den sjekker hvert element i arrayet mitt, deretter basert på ett premiss jeg har satt beholder den kun de elementene som "hører hjemm" etter de premissene jeg har satt og skiller ut alle andre.

const cheapItems = products.filter(({ price }) => price < 200);

console.log(cheapItems);

//Nå skal jeg finne navnene til elementene, da vil jeg bruke map methoden, grunnen for dette er at map tar den filtrerte listen og henter ut kun den verdien jeg ønsker for så å returnere ett nytt array som kun inneholder navnene.

const onlyNames = products.map(({ name }) => name);

console.log(onlyNames);

//Nå skal vi hente ut alle navna fra products lista så da kombinerer vi de to ovenfor. Vi filtrerer lista basert på et parameter, altså hva er kategorien til hvert objekt.
//Etter vi har lagt inn hvilke objekter vi vil beholde kan vi så produsere ett nytt array, dette arrayet skal kun displaye alle navnene som eksisterer i allNames, altså alle objekters nav om objektets kategori er "electronics"

const allNames = products
  .filter(({ category }) => category === "electronics")
  .map(({ name }) => name);

console.log(allNames);

//Nå skal vi sjekke om det finnes noen elementer i products arrayet som har en pris på over 1000 kroner, da må vi bruke some methoden.
// Some returnerer true eller false basert på et parameter. I dette tilfellet om en products.price har større verdi enn 1000. Dersom et objekt oppfyller kravene returnerer den true, om ingen objekter oppfyller kravene blir den false.
// Gjerne skift på verdiene til objektet over 1000 kroner for å se effekt.

const expensiveItemExists = products.some(function (products) {
  return products.price >= 1000;
});

console.log(expensiveItemExists);

//Til slutt skal vi legge sammen alle verdiene av objektenes pris. Her må vi bruke reduce.
//Reduce fungerer på følgende måte, den tar for seg hvert element, ett av gangen og legger dem sammen til en totalverdi.
//Reduce tar imot alle tallene fra products.price og legger dem samme i sum verdien, denne verdien starter på 0 ettersom det er det vi har lagt inn som argument nr 2.
//Skulle man øke verdien i det andre argumentet så vil totaltallet øke med like mye, dette er bare startverdien til sum.
//Sum er egentli bare dem nåværende verdien som reduce produserer og det andre argumentet nåværende verdi før operasjonen reduce igangsetter starter.

const totalCost = products.reduce((sum, products) => sum + products.price, 0);

console.log(totalCost);
