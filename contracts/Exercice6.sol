// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract Exercice6 {
    // Tableau dynamique
    uint[] public nombres;

    // Constructeur pour initialiser le tableau
    constructor(uint[] memory _nombres) {
        nombres = _nombres;
    }

    // Ajouter un nombre au tableau
    function ajouterNombre(uint nombre) public {
        nombres.push(nombre);
    }

    // Récupérer un élément à l'indice spécifié
    function getElement(uint index) public view returns (uint) {
        require(index < nombres.length, "Index hors limite");
        return nombres[index];
    }

    // Afficher tout le tableau
    function afficheTableau() public view returns (uint[] memory) {
        return nombres;
    }

    // Calculer la somme des nombres
    function calculerSomme() public view returns (uint) {
        uint somme = 0;
        for (uint i = 0; i < nombres.length; i++) {
            somme += nombres[i];
        }
        return somme;
    }
}
