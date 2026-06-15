// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

// Contrat abstrait Forme
abstract contract Forme {
    uint public x;
    uint public y;

    constructor(uint _x, uint _y) {
        x = _x;
        y = _y;
    }

    // Déplacer la forme
    function deplacerForme(uint dx, uint dy) public {
        x = dx;
        y = dy;
    }

    // Afficher les coordonnées
    function afficheXY() public view returns (uint, uint) {
        return (x, y);
    }

    // Fonction virtuelle pure
    function afficheInfos() public pure virtual returns (string memory) {
        return "Je suis une forme";
    }

    // Fonction virtuelle à implémenter
    function surface() public view virtual returns (uint);
}

// Contrat Rectangle héritant de Forme
contract Rectangle is Forme {
    uint public lo; // longueur
    uint public la; // largeur

    constructor(uint _x, uint _y, uint _longueur, uint _largeur) Forme(_x, _y) {
        lo = _longueur;
        la = _largeur;
    }

    // Implémenter la fonction surface
    function surface() public view override returns (uint) {
        return lo * la;
    }

    // Redéfinir afficheInfos
    function afficheInfos() public pure override returns (string memory) {
        return "Je suis Rectangle";
    }

    // Afficher longueur et largeur
    function afficheLoLa() public view returns (uint, uint) {
        return (lo, la);
    }
}
