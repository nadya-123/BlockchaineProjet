import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import getWeb3 from "../utils/web3";
import Exercice3Contract from "../contracts/Exercice3.json";
import BlockchainInfo from "../components/BlockchainInfo";

function Exercice3() {

  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [transaction, setTransaction] = useState(null);

  const [chaine1, setChaine1] = useState("");
  const [chaine2, setChaine2] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    const web3Instance = await getWeb3();
    const accounts = await web3Instance.eth.getAccounts();
    const networkId = await web3Instance.eth.net.getId();

    const deployedNetwork = Exercice3Contract.networks[networkId];

    const instance = new web3Instance.eth.Contract(
      Exercice3Contract.abi,
      deployedNetwork.address
    );

    setWeb3(web3Instance);
    setContract(instance);
    setAccount(accounts[0]);
  };

  // ================= FUNCTIONS =================

  const handleConcat = async () => {
    const res = await contract.methods.concatener(chaine1, chaine2).call();
    setResult(`Les deux chaînes "${chaine1}" et "${chaine2}" sont concaténées : "${res}"`);
  };

  const handleComparer = async () => {
    const res = await contract.methods.comparer(chaine1, chaine2).call();
    setResult(
      res
        ? `Les deux chaînes "${chaine1}" et "${chaine2}" sont IDENTIQUES`
        : `Les deux chaînes "${chaine1}" et "${chaine2}" sont DIFFERENTES`
    );
  };

  const handleLongueur = async () => {
    const res = await contract.methods.longueur(chaine1).call();
    setResult(`La longueur de "${chaine1}" est : ${res}`);
  };

  const handleSetGet = async () => {
    const tx = await contract.methods.setMessage(chaine1).send({
      from: account
    });

    const res = await contract.methods.getMessage().call();

    setTransaction(tx);
    setResult(`Message stocké dans le contrat : "${res}"`);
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
    outline: "none"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "10px",
    fontWeight: "700",
    color: "#0f172a",
    fontSize: "0.95rem"
  };

  const actionRowStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "12px",
    marginTop: "18px"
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
    minWidth: "150px"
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
    <div style={pageStyle}>
      <div style={layoutStyle}>
        <div style={heroStyle}>
          <h1 style={{ margin: 0, fontSize: "2.2rem" }}>
            Exercice 3 : Traitement des chaînes de caractères
          </h1>
          <p style={{ marginTop: "10px", color: "rgba(255,255,255,0.88)", fontSize: "1rem" }}>
            Analysez, concaténez et vérifiez des chaînes. Une transaction apparaît après Set/Get message.
          </p>
        </div>

        <div style={cardStyle}>
          <div style={{ display: "grid", gap: "24px", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            <div>
              <label style={labelStyle}>Chaîne 1</label>
              <input
                type="text"
                value={chaine1}
                onChange={(e) => setChaine1(e.target.value)}
                style={fieldStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Chaîne 2</label>
              <input
                type="text"
                value={chaine2}
                onChange={(e) => setChaine2(e.target.value)}
                style={fieldStyle}
              />
            </div>
          </div>

          <div style={actionRowStyle}>
            <button onClick={handleSetGet} style={buttonStyle}>Set/Get message</button>
            <button onClick={handleLongueur} style={buttonStyle}>Longueur</button>
            <button onClick={handleConcat} style={buttonStyle}>Concaténer</button>
            <button onClick={handleComparer} style={buttonStyle}>Comparer</button>
          </div>

          <div style={{ marginTop: "20px", color: "#475569", fontSize: "0.95rem" }}>
            Une vraie transaction est générée uniquement avec <strong>Set/Get message</strong>.
          </div>
        </div>

        {result && (
          <div style={resultCardStyle}>
            {result}
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "flex-start" }}>
          <Link to="/" style={linkStyle}>Retour au Sommaire</Link>
        </div>

        {web3 && contract && (
          <BlockchainInfo
            web3={web3}
            contractAddress={contract.options.address}
            transaction={transaction}
          />
        )}

      </div>
    </div>
  );
}

export default Exercice3;