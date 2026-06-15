import React, { useState, useEffect } from "react";

function BlockchainInfo({ web3, contractAddress, transaction, transactions }) {

  const [info, setInfo] = useState({
    networkId: "",
    account: "",
    blockNumber: "",
    blockHash: "",
    timestamp: "",
    parentHash: "",
    gasLimit: "",
    gasUsed: "",
    size: ""
  });

  const txItems = transactions && transactions.length ? transactions : transaction ? [transaction] : [];

  useEffect(() => {
    const loadData = async () => {
      const networkId = await web3.eth.net.getId();
      const accounts = await web3.eth.getAccounts();
      const blockNumber = await web3.eth.getBlockNumber();
      const block = await web3.eth.getBlock(blockNumber);

      setInfo({
        networkId: networkId.toString(),
        account: accounts[0],
        blockNumber: block.number.toString(),
        blockHash: block.hash,
        timestamp: new Date(Number(block.timestamp) * 1000).toLocaleString(),
        parentHash: block.parentHash,
        gasLimit: block.gasLimit.toString(),
        gasUsed: block.gasUsed.toString(),
        size: block.size.toString()
      });
    };

    if (web3) {
      loadData();
    }
  }, [web3]);

  return (
    <div style={{ marginTop: "30px" }}>

      {/* HEADER */}
      <div style={{
        background: "linear-gradient(90deg, #2563eb 0%, #0ea5e9 100%)",
        color: "white",
        padding: "22px",
        textAlign: "center",
        fontWeight: "700",
        fontSize: "22px",
        borderRadius: "20px 20px 0 0",
        boxShadow: "0 22px 60px rgba(15, 23, 42, 0.16)"
      }}>
        Informations de la Blockchain
      </div>

      {/* MAIN CONTAINER */}
      <div style={{
        backgroundColor: "#eff6ff",
        padding: "24px",
        width: "100%",
        display: "grid",
        gridTemplateColumns: "minmax(0, 55%) minmax(0, 45%)",
        gap: "24px",
        alignItems: "start",
        minWidth: 0,
        borderRadius: "0 0 20px 20px",
        border: "1px solid rgba(15, 23, 42, 0.08)"
      }}>

        {/* LEFT COLUMN 55% */}
        <div style={{
          minWidth: 0,
          paddingRight: "15px",
          backgroundColor: "#f5f7fb",
          borderRadius: "16px",
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.08)",
          border: "1px solid rgba(0, 0, 0, 0.08)",
          padding: "20px"
        }}>

          <h3 style={{ color: "#1f2937", marginBottom: "18px" }}>Blockchain</h3>

          {section("Infos du réseau :", (
            <>
              <p><strong>URL :</strong> HTTP://127.0.0.1:7545</p>
              <p><strong>ID :</strong> {info.networkId}</p>
            </>
          ))}

          {section("Infos du contrat :", (
            <>
              <p><strong>Adresse :</strong> {contractAddress}</p>
              <p><strong>Compte :</strong> {info.account}</p>
            </>
          ))}

          {section("Infos du dernier bloc :", (
            <>
              <p><strong>N° :</strong> {info.blockNumber}</p>
              <p><strong>Hash :</strong> {info.blockHash}</p>
              <p><strong>Timestamp :</strong> {info.timestamp}</p>
              <p><strong>parentHash :</strong> {info.parentHash}</p>
              <p><strong>gasLimit :</strong> {info.gasLimit}</p>
              <p><strong>gasUsed :</strong> {info.gasUsed}</p>
              <p><strong>size :</strong> {info.size}</p>
            </>
          ))}

        </div>

        {/* RIGHT COLUMN 45% */}
        <div style={{
          minWidth: 0,
          paddingLeft: "15px",
          backgroundColor: "#f5f7fb",
          borderRadius: "16px",
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.08)",
          border: "1px solid rgba(0, 0, 0, 0.08)",
          padding: "20px"
        }}>

            <>
              <h3 style={{ color: "#1f2937", marginBottom: "18px" }}>
                Transactions ({txItems.length})
              </h3>

              {txItems.length > 0 ? (
                txItems.map((tx, index) => (
                  section(`Transaction #${index + 1}`, (
                    <>
                      <p><strong>Numéro :</strong> {index + 1}</p>
                      <p><strong>Expéditeur :</strong> {tx.from || tx.from_address || "-"}</p>
                      <p><strong>Destinataire :</strong> {tx.to || tx.to_address || "-"}</p>
                      <p><strong>Hash :</strong> {tx.transactionHash || tx.hash || "-"}</p>
                      <p><strong>Bloc :</strong> {tx.blockNumber || tx.blockHash || "-"}</p>
                      <p><strong>Gas utilisé :</strong> {tx.gasUsed || "-"}</p>
                      <p><strong>Statut :</strong> {typeof tx.status === "boolean" ? (tx.status ? "Succès" : "Échec") : "Inconnu"}</p>
                    </>
                  ), index)
                ))
              ) : (
                <div style={{ color: "#374151", fontStyle: "italic" }}>
                  Aucune transaction exécutée.
                  Les fonctions de cet exercice sont de type view et pure.
                </div>
              )}
            </>
        </div>

      </div>
    </div>
  );
}

/* SECTION STYLE */
function section(title, content, key) {
  return (
    <div key={key} style={{
      backgroundColor: "#f8fafc",
      marginBottom: "18px",
      borderRadius: "14px",
      overflow: "hidden",
      minWidth: 0,
      border: "1px solid rgba(15, 23, 42, 0.08)"
    }}>
      <div style={{
        backgroundColor: "#1e3a8a",
        color: "white",
        padding: "12px 14px",
        fontWeight: "700",
        fontSize: "0.98rem"
      }}>
        {title}
      </div>
      <div style={{
        backgroundColor: "#ECF0F1",
        padding: "10px",
        minWidth: 0,
        wordBreak: "break-all"
      }}>
        {content}
      </div>
    </div>
  );
}

export default BlockchainInfo;