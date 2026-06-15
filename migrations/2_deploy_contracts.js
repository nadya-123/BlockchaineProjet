const Exercice1 = artifacts.require("Exercice1");
const Exercice2 = artifacts.require("Exercice2");
const Exercice3 = artifacts.require("Exercice3");
const Exercice4 = artifacts.require("Exercice4");
const Exercice5 = artifacts.require("Exercice5");
const Exercice6 = artifacts.require("Exercice6");
const Rectangle = artifacts.require("Rectangle");
const Payment = artifacts.require("Payment");

module.exports = function(deployer, network, accounts) {
  // Exercice 1 : Addition (initialiser avec 10 et 20)
  deployer.deploy(Exercice1, 10, 20);

  // Exercice 2 : Conversion
  deployer.deploy(Exercice2);

  // Exercice 3 : Gestion des chaînes
  deployer.deploy(Exercice3);

  // Exercice 4 : Test positif
  deployer.deploy(Exercice4);

  // Exercice 5 : Test parité
  deployer.deploy(Exercice5);

  // Exercice 6 : Gestion tableaux (initialiser avec [1, 2, 3, 4, 5])
  deployer.deploy(Exercice6, [1, 2, 3, 4, 5]);

  // Exercice 7 : Rectangle (x=0, y=0, longueur=10, largeur=5)
  deployer.deploy(Rectangle, 0, 0, 10, 5);

  // Exercice 8 : Payment (destinataire = premier compte Ganache)
  deployer.deploy(Payment, accounts[0]);
};