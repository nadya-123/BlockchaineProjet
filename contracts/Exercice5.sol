// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract Exercice5 {
    uint public lastNumber;
    bool public lastResult;

    function estPair(uint nombre) public pure returns (bool) {
        return nombre % 2 == 0;
    }

    function verifierParite(uint nombre) public returns (bool) {
        bool pair = estPair(nombre);
        lastNumber = nombre;
        lastResult = pair;
        return pair;
    }
}
