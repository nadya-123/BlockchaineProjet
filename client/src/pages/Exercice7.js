import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import getWeb3 from "../utils/web3";
import Exercice7Contract from "../contracts/Rectangle.json";
import BlockchainInfo from "../components/BlockchainInfo";

function Exercice7() {

  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");

  const [x, setX] = useState("");
  const [y, setY] = useState("");

  const [dx, setDx] = useState("");
  const [dy, setDy] = useState("");

  const [longueur, setLongueur] = useState("");
  const [largeur, setLargeur] = useState("");

  const [surface, setSurface] = useState("");

  const [info, setInfo] = useState("");

  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {

    const web3Instance = await getWeb3();
    const accounts = await web3Instance.eth.getAccounts();
    const networkId = await web3Instance.eth.net.getId();

    const deployedNetwork =
      Exercice7Contract.networks[networkId];

    const instance =
      new web3Instance.eth.Contract(
        Exercice7Contract.abi,
        deployedNetwork.address
      );

    setWeb3(web3Instance);
    setContract(instance);
    setAccount(accounts[0]);

    chargerInfos(instance);
  };

  const chargerInfos = async (instance) => {

    const xy =
      await instance.methods.afficheXY().call();

    const loLa =
      await instance.methods.afficheLoLa().call();

    setX(xy[0]);
    setY(xy[1]);

    setLongueur(loLa[0]);
    setLargeur(loLa[1]);
  };

  const deplacer = async () => {

    const tx =
      await contract.methods
        .deplacerForme(dx, dy)
        .send({
          from: account
        });

    setTransaction(tx);

    chargerInfos(contract);
  };

  const calculSurface = async () => {

    const res =
      await contract.methods.surface().call();

    setSurface(res);
  };

  const afficherInfos = async () => {

    const res =
      await contract.methods.afficheInfos().call();

    setInfo(res);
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
        Exercice 7 : Rectangle et Héritage
      </div>

      {/* COORDONNÉES */}

      <div
        style={{
          backgroundColor: "#D3D3D3",
          padding: "20px"
        }}
      >

        <h3>Coordonnées actuelles</h3>

        <p>
          X : <strong>{x}</strong>
        </p>

        <p>
          Y : <strong>{y}</strong>
        </p>

      </div>

      {/* DEPLACER */}

      <div
        style={{
          padding: "20px"
        }}
      >

        <h3>Déplacer la forme</h3>

        <input
          type="number"
          placeholder="dx"
          value={dx}
          onChange={(e) => setDx(e.target.value)}
          style={{ padding: "8px" }}
        />

        <input
          type="number"
          placeholder="dy"
          value={dy}
          onChange={(e) => setDy(e.target.value)}
          style={{
            padding: "8px",
            marginLeft: "10px"
          }}
        />

        <button
          onClick={deplacer}
          style={btnStyle}
        >
          Déplacer
        </button>

      </div>

      {/* RECTANGLE */}

      <div
        style={{
          backgroundColor: "#7593c0",
          padding: "20px"
        }}
      >

        <p>
          Longueur : <strong>{longueur}</strong>
        </p>

        <p>
          Largeur : <strong>{largeur}</strong>
        </p>

      </div>

      {/* SURFACE */}

      <div style={{ padding: "20px" }}>

        <button
          onClick={calculSurface}
          style={btnStyle}
        >
          Calculer Surface
        </button>

        {surface !== "" && (
          <div
            style={{
              marginTop: "10px",
              fontWeight: "bold"
            }}
          >
            Surface = {surface}
          </div>
        )}

      </div>

      {/* INFO */}

      <div style={{ padding: "20px" }}>

        <button
          onClick={afficherInfos}
          style={btnStyle}
        >
          Afficher Infos
        </button>

        {info && (
          <div
            style={{
              marginTop: "10px",
              fontWeight: "bold"
            }}
          >
            {info}
          </div>
        )}

      </div>

      {/* SOMMAIRE */}

      <div style={{ paddingLeft: "20px" }}>
        <Link to="/">
          Sommaire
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

const btnStyle = {
  marginLeft: "10px",
  backgroundColor: "#273C8F",
  color: "white",
  border: "1px solid red",
  padding: "10px 15px",
  cursor: "pointer"
};

export default Exercice7;