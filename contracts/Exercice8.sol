// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract Payment {
    address public recipient;

    // Constructeur
    constructor(address _recipient) {
        recipient = _recipient;
    }

    // Recevoir un paiement
    function receivePayment() public payable {
        require(msg.value > 0, "Le montant doit etre superieur a 0");
    }

    // Retirer les fonds
    function withdraw() public {
        require(msg.sender == recipient, "Seul le destinataire peut retirer");
        payable(recipient).transfer(address(this).balance);
    }

    // Obtenir le solde du contrat
    function getBalance() public view returns (uint) {
        return address(this).balance;
    }
}
