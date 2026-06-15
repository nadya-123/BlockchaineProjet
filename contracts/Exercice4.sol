// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract Exercice4 {
    int public lastNumber;
    bool public lastResult;

    function estPositif(int nombre) public pure returns (bool) {
        return nombre >= 0;
    }

    function verifierPositif(int nombre) public returns (bool) {
        bool positif = estPositif(nombre);
        lastNumber = nombre;
        lastResult = positif;
        return positif;
    }
}
