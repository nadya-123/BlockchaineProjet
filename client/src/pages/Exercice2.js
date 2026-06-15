import React, { useState, useEffect } from 'react';
import {
  Typography,
  Button,
  TextField,
  Box,
  Paper,
  Grid,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material';
import { Link } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';

import Layout from '../components/Layout';
import BlockchainInfo from '../components/BlockchainInfo';

import getWeb3 from '../utils/web3';
import Exercice2Contract from '../contracts/Exercice2.json';
import BackButton from "../components/BackButton";

function Exercice2() {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [montantEther, setMontantEther] = useState('');
  const [montantWei, setMontantWei] = useState('');
  const [resultEtherToWei, setResultEtherToWei] = useState('');
  const [resultWeiToEther, setResultWeiToEther] = useState('');

  useEffect(() => {
    initWeb3();
  }, []);

  const initWeb3 = async () => {
    try {
      const web3Instance = await getWeb3();
      const accounts = await web3Instance.eth.getAccounts();
      const networkId = await web3Instance.eth.net.getId();

      const deployedNetwork = Exercice2Contract.networks[networkId];
      if (!deployedNetwork?.address) {
        setError("Contrat non déployé");
        return;
      }

      const contractInstance = new web3Instance.eth.Contract(
        Exercice2Contract.abi,
        deployedNetwork.address
      );

      setWeb3(web3Instance);
      setContract(contractInstance);
      setAccount(accounts[0]);
    } catch (err) {
      setError("Erreur de connexion blockchain");
    }
  };

  const convertEtherToWei = async () => {
    setLoading(true);
    const result = await contract.methods.etherEnWei(montantEther).call();
    setResultEtherToWei(result.toString());
    setLoading(false);
  };

  const convertWeiToEther = async () => {
    setLoading(true);
    const result = await contract.methods.weiEnEther(montantWei).call();
    setResultWeiToEther(result.toString());
    setLoading(false);
  };

  return (
    <Layout>
      <BackButton />




      <Box sx={{ mb: 4 }}>
        <Typography variant="h4">💱 Exercice 2</Typography>
      </Box>

      <Divider sx={{ mb: 4 }} />

      {error && <Alert severity="error">{error}</Alert>}

      <Grid container spacing={4}>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography>Ether → Wei</Typography>

            <TextField
              fullWidth
              type="number"
              value={montantEther}
              onChange={(e) => setMontantEther(e.target.value)}
              sx={{ my: 2 }}
            />

            <Button
              fullWidth
              variant="contained"
              onClick={convertEtherToWei}
              disabled={loading}
            >
              Convertir
            </Button>

            {resultEtherToWei && (
              <Alert sx={{ mt: 2 }} severity="success">
                {resultEtherToWei} Wei
              </Alert>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography>Wei → Ether</Typography>

            <TextField
              fullWidth
              type="number"
              value={montantWei}
              onChange={(e) => setMontantWei(e.target.value)}
              sx={{ my: 2 }}
            />

            <Button
              fullWidth
              variant="contained"
              onClick={convertWeiToEther}
              disabled={loading}
            >
              Convertir
            </Button>

            {resultWeiToEther && (
              <Alert sx={{ mt: 2 }} severity="success">
                {resultWeiToEther} Ether
              </Alert>
            )}
          </Paper>
        </Grid>
      </Grid>

      

      {/* Blockchain Info SANS transaction */}
      {web3 && contract && (
        <BlockchainInfo
          web3={web3}
          contractAddress={contract.options.address}
        />
      )}
    </Layout>
  );
}

export default Exercice2;