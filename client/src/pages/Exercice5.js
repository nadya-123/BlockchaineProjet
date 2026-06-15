import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import getWeb3 from "../utils/web3";
import Exercice5Contract from "../contracts/Exercice5.json";
import BlockchainInfo from "../components/BlockchainInfo";

function Exercice5() {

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

    const deployedNetwork = Exercice5Contract.networks[networkId];

    const instance = new web3Instance.eth.Contract(
      Exercice5Contract.abi,
      deployedNetwork.address
    );

    setWeb3(web3Instance);
    setContract(instance);
    setAccount(accounts[0]);
  };

  const verifierParite = async () => {
    if (!contract || nombre === "") return;

    const tx = await contract.methods.verifierParite(nombre).send({
      from: account,
      gas: 3000000
    });

    const res = await contract.methods.estPair(nombre).call();

    setTransaction(tx);
    setResult(
      res
        ? `Le nombre ${nombre} est PAIR ✅`
        : `Le nombre ${nombre} est IMPAIR ❌`
    );
  };

  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "#eef4fb",
    fontFamily: "Inter, Arial, sans-serif",
    color: "#102a43"
  };

  const layoutStyle = {
    maxWidth: "1080px",
    margin: "0 auto",
    padding: "30px 20px 40px"
  };

  const heroStyle = {
    background: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)",
    color: "white",
    borderRadius: "24px",
    padding: "34px 28px",
    textAlign: "center",
    boxShadow: "0 24px 80px rgba(15, 23, 42, 0.15)",
    marginBottom: "24px"
  };

  const cardStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "22px",
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.08)",
    padding: "28px",
    marginBottom: "24px",
    border: "1px solid rgba(15, 23, 42, 0.06)"
  };

  const fieldStyle = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #d2dae8",
    backgroundColor: "#f8fbff",
    color: "#102a43",
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "10px",
    fontWeight: "700",
    color: "#0f172a",
    fontSize: "0.95rem"
  };

  const buttonStyle = {
    border: "none",
    borderRadius: "14px",
    padding: "14px 22px",
    cursor: "pointer",
    fontWeight: "700",
    color: "white",
    backgroundColor: "#1d4ed8",
    transition: "transform 0.2s ease, background-color 0.2s ease",
    minWidth: "150px",
    marginTop: "18px"
  };

  const resultCardStyle = {
    backgroundColor: "#f0f9ff",
    border: "1px solid #bae6fd",
    color: "#0f172a",
    borderRadius: "18px",
    padding: "18px 22px",
    marginTop: "20px",
    boxShadow: "0 12px 36px rgba(15, 23, 42, 0.08)"
  };

  const linkStyle = {
    display: "inline-block",
    marginTop: "18px",
    color: "#2563eb",
    fontWeight: "700",
    textDecoration: "none"
  };

  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* HEADER */}
      <div
        style={{
          backgroundColor: "#273C8F",
          color: "white",
          padding: "20px",
          textAlign: "center",
          fontSize: "24px",
          fontWeight: "bold"
        }}
      >
        Exercice 5 : Tester la parité d’un nombre
      </div>

      {/* INPUT */}
      <div
        style={{
          backgroundColor: "#D3D3D3",
          padding: "25px",
          textAlign: "center"
        }}
      >
        <label style={{ fontWeight: "bold" }}>
          Entrez un nombre :
        </label>

        <br />
        <br />

        <input
          type="number"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={{
            width: "250px",
            padding: "10px"
          }}
        />

        <br />
        <br />

        <button
          onClick={verifierParite}
          style={{
            backgroundColor: "#273C8F",
            color: "white",
            padding: "10px 20px",
            border: "1px solid red",
            cursor: "pointer"
          }}
        >
          Vérifier
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <div
          style={{
            backgroundColor: "#628db1",
            padding: "15px",
            textAlign: "center",
            fontWeight: "bold"
          }}
        >
          {result}
        </div>
      )}

      {/* LINK */}
      <div style={{ marginTop: "20px", paddingLeft: "20px" }}>
        <Link to="/">Sommaire</Link>
      </div>

      {/* BLOCKCHAIN */}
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

export default Exercice5;