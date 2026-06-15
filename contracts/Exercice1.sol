// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract Exercice1 {
    // Variables d'état
    uint public nombre1;
    uint public nombre2;

    // Constructeur pour initialiser les variables
    constructor(uint _nombre1, uint _nombre2) {
        nombre1 = _nombre1;
        nombre2 = _nombre2;
    }

    // Fonction view : calcule la somme des variables d'état
    function addition1() public view returns (uint) {
        return nombre1 + nombre2;
    }

    // Fonction pure : calcule la somme de deux paramètres
    function addition2(uint a, uint b) public pure returns (uint) {
        return a + b;
    }
}
