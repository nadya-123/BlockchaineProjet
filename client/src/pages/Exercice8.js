import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import getWeb3 from "../utils/web3";
import PaymentContract from "../contracts/Payment.json";
import BlockchainInfo from "../components/BlockchainInfo";

function Exercice8() {

  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);

  const [account, setAccount] = useState("");

  const [recipient, setRecipient] = useState("");
  const [balance, setBalance] = useState("0");

  const [amount, setAmount] = useState("");

  const [transaction, setTransaction] = useState(null);

  const [message, setMessage] = useState("");

  useEffect(() => {
    init();
  }, []);

  const init = async () => {

    try {

      const web3Instance = await getWeb3();

      const accounts =
        await web3Instance.eth.getAccounts();

      const networkId =
        await web3Instance.eth.net.getId();

      const deployedNetwork =
        PaymentContract.networks[networkId];

      if (!deployedNetwork) {
        setMessage("Contrat Payment non déployé");
        return;
      }

      const instance =
        new web3Instance.eth.Contract(
          PaymentContract.abi,
          deployedNetwork.address
        );

      setWeb3(web3Instance);
      setContract(instance);
      setAccount(accounts[0]);

      await chargerInfos(
        instance,
        web3Instance
      );

    } catch (err) {

      console.error(err);

      setMessage(
        "Erreur de connexion à la blockchain"
      );
    }
  };

  const chargerInfos = async (
    instance,
    web3Instance
  ) => {

    try {

      const rec =
        await instance.methods.recipient().call();

      const bal =
        await instance.methods.getBalance().call();

      setRecipient(rec);

      setBalance(
        web3Instance.utils.fromWei(
          bal.toString(),
          "ether"
        )
      );

    } catch (err) {
      console.error(err);
    }
  };

  const envoyerPaiement = async () => {

    try {

      if (!amount || Number(amount) <= 0) {

        setMessage(
          "Veuillez saisir un montant supérieur à 0"
        );

        return;
      }

      const tx =
        await contract.methods
          .receivePayment()
          .send({
            from: account,
            value: web3.utils.toWei(
              amount,
              "ether"
            )
          });

      setTransaction(tx);

      setMessage(
        "Paiement effectué ✅"
      );

      await chargerInfos(
        contract,
        web3
      );

    } catch (err) {

      console.error(err);

      setMessage(
        "Erreur lors du paiement ❌"
      );
    }
  };

  const retirer = async () => {

    try {

      const tx =
        await contract.methods
          .withdraw()
          .send({
            from: account
          });

      setTransaction(tx);

      setMessage(
        "Retrait effectué ✅"
      );

      await chargerInfos(
        contract,
        web3
      );

    } catch (err) {

      console.error(err);

      setMessage(
        "Seul le destinataire peut retirer ❌"
      );
    }
  };


   return (
  <div style={{ fontFamily: "Arial", backgroundColor: "#f4f6f9" }}>

    {/* HEADER */}

    <div
      style={{
        backgroundColor: "#273C8F",
        color: "white",
        padding: "25px",
        textAlign: "center",
        fontSize: "28px",
        fontWeight: "bold"
      }}
    >
      💰 Exercice 8 : Payment (msg.sender & msg.value)
    </div>

    {/* INFOS CONTRAT */}

    <div
      style={{
        backgroundColor: "white",
        margin: "20px",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}
    >
      <h2 style={{ color: "#273C8F" }}>
        Informations du contrat
      </h2>

      <p>
        <strong>Destinataire :</strong>
      </p>

      <div
        style={{
          backgroundColor: "#f5f5f5",
          padding: "10px",
          borderRadius: "5px",
          wordBreak: "break-all"
        }}
      >
        {recipient}
      </div>

      <p style={{ marginTop: "15px" }}>
        <strong>Solde du contrat :</strong>
      </p>

      <div
        style={{
          backgroundColor: "#dff0d8",
          padding: "10px",
          borderRadius: "5px",
          fontWeight: "bold",
          color: "#2e7d32"
        }}
      >
        {balance} ETH
      </div>
    </div>

    {/* PAYMENT + RETRAIT */}

    <div
      style={{
        display: "flex",
        gap: "20px",
        margin: "20px"
      }}
    >

      {/* ENVOI */}

      <div
        style={{
          flex: 1,
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
        }}
      >
        <h3 style={{ color: "#273C8F" }}>
          Envoyer un paiement
        </h3>

        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
          placeholder="Montant en ETH"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px"
          }}
        />

        <button
          onClick={envoyerPaiement}
          style={{
            width: "100%",
            backgroundColor: "#273C8F",
            color: "white",
            border: "none",
            padding: "12px",
            cursor: "pointer",
            borderRadius: "5px"
          }}
        >
          Envoyer
        </button>
      </div>

      {/* RETRAIT */}

      <div
        style={{
          flex: 1,
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
        }}
      >
        <h3 style={{ color: "#273C8F" }}>
          Retrait
        </h3>

        <p>
          Le destinataire peut retirer
          tous les fonds du contrat.
        </p>

        <button
          onClick={retirer}
          style={{
            width: "100%",
            backgroundColor: "#273C8F",
            color: "white",
            border: "none",
            padding: "12px",
            cursor: "pointer",
            borderRadius: "5px"
          }}
        >
          Retirer les fonds
        </button>
      </div>

    </div>

    {/* MESSAGE */}

    {message && (
      <div
        style={{
          margin: "20px",
          padding: "15px",
          borderRadius: "8px",
          backgroundColor:
            message.includes("✅")
              ? "#d4edda"
              : "#f8d7da",
          color:
            message.includes("✅")
              ? "#155724"
              : "#721c24",
          fontWeight: "bold"
        }}
      >
        {message}
      </div>
    )}

    {/* SOMMAIRE */}

    <div
      style={{
        marginLeft: "20px",
        marginBottom: "20px"
      }}
    >
      <Link to="/">
        ⬅ Retour au Sommaire
      </Link>
    </div>

    {/* BLOCKCHAIN */}

    {web3 && contract && (
      <BlockchainInfo
        web3={web3}
        contractAddress={
          contract.options.address
        }
        transaction={transaction}
      />
    )}

  </div>
);
}
export default Exercice8;