import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import getWeb3 from "../utils/web3";
import Exercice6Contract from "../contracts/Exercice6.json";
import BlockchainInfo from "../components/BlockchainInfo";

function Exercice6() {

  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");

  const [nouveauNombre, setNouveauNombre] = useState("");
  const [indexRecherche, setIndexRecherche] = useState("");

  const [tableau, setTableau] = useState([]);
  const [element, setElement] = useState("");
  const [somme, setSomme] = useState("");

  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {

    const web3Instance = await getWeb3();
    const accounts = await web3Instance.eth.getAccounts();
    const networkId = await web3Instance.eth.net.getId();

    const deployedNetwork =
      Exercice6Contract.networks[networkId];

    const instance =
      new web3Instance.eth.Contract(
        Exercice6Contract.abi,
        deployedNetwork.address
      );

    setWeb3(web3Instance);
    setContract(instance);
    setAccount(accounts[0]);

    chargerTableau(instance);
  };

  const chargerTableau = async (instance) => {

    const data =
      await instance.methods.afficheTableau().call();

    setTableau(data);
  };

  const ajouterNombre = async () => {

    const tx =
      await contract.methods
        .ajouterNombre(nouveauNombre)
        .send({
          from: account
        });

    setTransaction(tx);

    chargerTableau(contract);

    setNouveauNombre("");
  };

  const rechercherElement = async () => {

    const res =
      await contract.methods
        .getElement(indexRecherche)
        .call();

    setElement(res);
  };

  const calculerSomme = async () => {

    const res =
      await contract.methods
        .calculerSomme()
        .call();

    setSomme(res);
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
        Exercice 6 : Gestion des tableaux
      </div>

      {/* AJOUT */}

      <div
        style={{
          backgroundColor: "#D3D3D3",
          padding: "20px"
        }}
      >

        <h3>Ajouter un nombre</h3>

        <input
          type="number"
          value={nouveauNombre}
          onChange={(e) =>
            setNouveauNombre(e.target.value)
          }
          style={{
            width: "250px",
            padding: "8px"
          }}
        />

        <button
          onClick={ajouterNombre}
          style={btnStyle}
        >
          Ajouter
        </button>

      </div>

      {/* TABLEAU */}

      <div
        style={{
          backgroundColor: "#a6ade0",
          padding: "15px"
        }}
      >
        <strong>Tableau :</strong>{" "}
        {tableau.join(" , ")}
      </div>

      {/* ELEMENT */}

      <div
        style={{
          padding: "20px"
        }}
      >

        <h3>Rechercher un élément</h3>

        <input
          type="number"
          value={indexRecherche}
          onChange={(e) =>
            setIndexRecherche(e.target.value)
          }
          style={{
            width: "250px",
            padding: "8px"
          }}
        />

        <button
          onClick={rechercherElement}
          style={btnStyle}
        >
          Rechercher
        </button>

        {element !== "" && (
          <div
            style={{
              marginTop: "10px",
              fontWeight: "bold"
            }}
          >
            Élément trouvé : {element}
          </div>
        )}

      </div>

      {/* SOMME */}

      <div
        style={{
          padding: "20px"
        }}
      >

        <button
          onClick={calculerSomme}
          style={btnStyle}
        >
          Calculer la somme
        </button>

        {somme !== "" && (
          <div
            style={{
              marginTop: "10px",
              fontWeight: "bold"
            }}
          >
            Somme = {somme}
          </div>
        )}

      </div>

      {/* SOMMAIRE */}

      <div style={{ paddingLeft: "20px" }}>
        <Link to="/">Sommaire</Link>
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

const btnStyle = {
  marginLeft: "10px",
  backgroundColor: "#273C8F",
  color: "white",
  border: "1px solid red",
  padding: "10px 15px",
  cursor: "pointer"
};

export default Exercice6;