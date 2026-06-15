import React, { useState, useEffect } from "react";
import {
  Typography,
  Button,
  TextField,
  Box,
  Paper,
  Grid,
  Alert,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import BlockchainInfo from "../components/BlockchainInfo";

import getWeb3 from "../utils/web3";
import Exercice1Contract from "../contracts/Exercice1.json";
import BackButton from "../components/BackButton";

function Exercice1() {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [error, setError] = useState("");

  const [nombre1, setNombre1] = useState("");
  const [nombre2, setNombre2] = useState("");
  const [result1, setResult1] = useState("");
  const [result2, setResult2] = useState("");

  const [a, setA] = useState("");
  const [b, setB] = useState("");

  const [transactions] = useState([]);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    try {
      const web3Instance = await getWeb3();
      const accounts = await web3Instance.eth.getAccounts();
      const networkId = await web3Instance.eth.net.getId();

      const deployedNetwork = Exercice1Contract.networks[networkId];

      if (!deployedNetwork) {
        setError("❌ Contrat non déployé. Faites : truffle migrate --reset");
        return;
      }

      const instance = new web3Instance.eth.Contract(
        Exercice1Contract.abi,
        deployedNetwork.address
      );

      setWeb3(web3Instance);
      setContract(instance);
      setAccount(accounts[0]);

      // Charger variables d'état
      const n1 = await instance.methods.nombre1().call();
      const n2 = await instance.methods.nombre2().call();
      setNombre1(n1);
      setNombre2(n2);
    } catch (err) {
      console.error(err);
      setError("Erreur de connexion à la blockchain");
    }
  };

  const handleAddition1 = async () => {
    if (!contract) return;
    try {
      const res = await contract.methods.addition1().call();
      setResult1(res);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de addition1()");
    }
  };

  const handleAddition2 = async () => {
    if (!contract) return;
    if (!a || !b) {
      setError("Veuillez remplir les deux champs");
      return;
    }

    try {
      const res = await contract.methods.addition2(a, b).call();

    setResult2(res);
    setError("");
    } catch (err) {
      console.error(err);
      setError("Erreur lors du calcul");
    }
  };

  return (
    <Layout>

    <BackButton />



      <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
        ➕ Exercice 1 : Somme de deux variables
      </Typography>

      <Divider sx={{ mb: 3 }} />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Variables d'état */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Variables d'état
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography>Nombre 1 : <strong>{nombre1}</strong></Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography>Nombre 2 : <strong>{nombre2}</strong></Typography>
          </Grid>
        </Grid>
      </Paper>

      {/* addition1 */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          addition1() - view
        </Typography>
        <Button variant="contained" onClick={handleAddition1}>
          Calculer addition1()
        </Button>
        {result1 && (
          <Typography sx={{ mt: 2 }}>
            Résultat : {nombre1} + {nombre2} = <strong>{result1}</strong>
          </Typography>
        )}
      </Paper>

      {/* addition2 */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          addition2(a, b) - pure
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={5}>
            <TextField
              fullWidth
              label="Nombre A"
              type="number"
              value={a}
              onChange={(e) => setA(e.target.value)}
            />
          </Grid>
          <Grid item xs={5}>
            <TextField
              fullWidth
              label="Nombre B"
              type="number"
              value={b}
              onChange={(e) => setB(e.target.value)}
            />
          </Grid>
          <Grid item xs={2}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleAddition2}
              sx={{ height: "56px" }}
            >
              Calculer
            </Button>
          </Grid>
        </Grid>

        {result2 && (
          <Typography sx={{ mt: 2 }}>
            Résultat : {a} + {b} = <strong>{result2}</strong>
          </Typography>
        )}
      </Paper>

      

      {/* Infos Blockchain */}
      {web3 && contract && (
        <BlockchainInfo
          web3={web3}
          contractAddress={contract.options.address}
          transactions={transactions}
        />
      )}
    </Layout>
  );
}

export default Exercice1;