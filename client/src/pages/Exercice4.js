import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import getWeb3 from "../utils/web3";
import Exercice4Contract from "../contracts/Exercice4.json";
import BlockchainInfo from "../components/BlockchainInfo";

function Exercice4() {

  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [transaction, setTransaction] = useState(null);

  const [nombre, setNombre] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    const web3Instance = await getWeb3();
    const accounts = await web3Instance.eth.getAccounts();
    const networkId = await web3Instance.eth.net.getId();

    const deployedNetwork = Exercice4Contract.networks[networkId];

    const instance = new web3Instance.eth.Contract(
      Exercice4Contract.abi,
      deployedNetwork.address
    );

    setWeb3(web3Instance);
    setContract(instance);
    setAccount(accounts[0]);
  };

  const handleCheck = async () => {
    const tx = await contract.methods.verifierPositif(nombre).send({
      from: account,
      gas: 3000000
    });

    const res = await contract.methods.estPositif(nombre).call();

    setTransaction(tx);
    setResult(
      res
        ? `Le nombre ${nombre} est POSITIF ✅`
        : `Le nombre ${nombre} est NEGATIF ❌`
    );
  };

  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* HEADER */}
      <div style={{
        backgroundColor: "#273C8F",
        color: "white",
        padding: "20px",
        textAlign: "center",
        fontSize: "24px",
        fontWeight: "bold"
      }}>
        Exercice 4 : Tester le signe d’un nombre
      </div>

      {/* INPUT SECTION */}
      <div style={{ backgroundColor: "#D3D3D3", padding: "20px" }}>

        <div style={{ textAlign: "center" }}>
          <label>Entrez un nombre :</label><br />
          <input
            type="number"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={{ width: "250px", padding: "8px" }}
          />
        </div>

        <div style={{
          marginTop: "20px",
          textAlign: "center"
        }}>
          <button onClick={handleCheck} style={btnStyle}>
            Vérifier
          </button>
        </div>

      </div>

      {/* RESULT */}
      {result && (
        <div style={{
          backgroundColor: "#706cad",
          padding: "15px",
          textAlign: "center",
          fontWeight: "bold"
        }}>
          {result}
        </div>
      )}

      <div style={{ paddingLeft: "20px", marginTop: "10px" }}>
        <Link to="/">Sommaire</Link>
      </div>

      {/* Blockchain Dashboard */}
      {web3 && contract && (
        <BlockchainInfo
          web3={web3}
          contractAddress={contract.options.address}
          transaction={transaction}
        />
      )}

    </div>
  );
}

const btnStyle = {
  backgroundColor: "#273C8F",
  color: "white",
  border: "1px solid red",
  padding: "10px 15px",
  cursor: "pointer"
};

export default Exercice4;