import Web3 from "web3";

const getWeb3 = async () => {
  try {
    const provider = new Web3.providers.HttpProvider("http://127.0.0.1:7545");
    const web3 = new Web3(provider);

    const accounts = await web3.eth.getAccounts();
    console.log("✅ Connecté à Ganache");
    console.log("✅ Compte:", accounts[0]);

    return web3;
  } catch (error) {
    console.error("❌ Erreur connexion Ganache:", error);
    throw error;
  }
};

export default getWeb3;