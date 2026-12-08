# BlockchainProjet – Decentralized Application (dApp)

## 📌 Project Overview

This project consists of developing a Decentralized Application (dApp) as part of the Blockchain and Web3 module (Academic Year 2025/2026).

The application provides a graphical interface to interact with eight Solidity smart contracts developed as part of TP 3. It allows users to execute smart contract functions and visualize blockchain-related information.

## 🎯 Objectives

- Develop eight smart contracts using Solidity.
- Deploy smart contracts on a local blockchain using Truffle and Ganache.
- Build an interactive frontend using ReactJS.
- Enable communication between the frontend and smart contracts using Web3.js.
- Display blockchain and transaction information.

## 🛠️ Technologies Used

- **Solidity** – Smart contract development.
- **Truffle** – Smart contract compilation and deployment.
- **Ganache** – Local Ethereum blockchain.
- **ReactJS** – Frontend development.
- **Web3.js** – Interaction with smart contracts.
- **React Router** – Navigation between exercise pages.

## ✨ Features

- Eight dedicated interfaces corresponding to the eight Solidity exercises.
- Interactive forms and buttons to execute smart contract functions.
- Display of function execution results.
- Navigation between exercises using React Router.
- Display of blockchain information, including the latest block and connected account.
- Display of transaction details, including transaction hash and gas used.

## 📂 Project Structure

```text
BlockchainProjet/
│
├── client/          # ReactJS frontend
│
├── contracts/       # Solidity smart contracts
│
├── migrations/      # Truffle deployment scripts
│
├── test/            # Smart contract tests
│
├── truffle-config.js
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/nadya-123/BlockchainProjet.git
cd BlockchainProjet
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start Ganache

Launch Ganache and configure your local blockchain network.

### 4. Compile smart contracts

```bash
truffle compile
```

### 5. Deploy smart contracts

```bash
truffle migrate --reset
```

### 6. Run the frontend

```bash
cd client
npm install
npm start
```

## 🔐 MetaMask Integration

MetaMask integration was an optional feature in the project specifications and was not implemented in this version.

## 👩‍💻 Author

**Nadya Oufdime**

Engineering Student – Software Engineering and Artificial Intelligence (ILIA)

## 🎓 Academic Context

- **Module:** Blockchain and Web3
- **Academic Year:** 2025/2026
- **Institution:** Faculté des Sciences et Techniques d'Errachidia – Université Moulay Ismaïl
