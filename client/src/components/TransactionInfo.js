import React from "react";
import { Paper, Typography, Box } from "@mui/material";

function TransactionInfo({ transactions }) {
  if (!transactions || transactions.length === 0) return null;

  return (
    <Box sx={{ mt: 4 }}>
      <Paper
        elevation={3}
        sx={{ backgroundColor: "#90EE90", p: 2, mb: 2 }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Transactions ({transactions.length})
        </Typography>
      </Paper>

      {transactions.map((tx, i) => (
        <Paper
          key={i}
          elevation={3}
          sx={{ backgroundColor: "#4169E1", p: 2, mb: 2 }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", mb: 2, color: "white" }}
          >
            Transaction #{i + 1}
          </Typography>

          <Typography sx={{ color: "white" }}>
            <strong>Numéro :</strong> {i + 1}
          </Typography>
          <Typography sx={{ color: "white", wordBreak: "break-all" }}>
            <strong>Expéditeur :</strong> {tx.from}
          </Typography>
          <Typography sx={{ color: "white", wordBreak: "break-all" }}>
            <strong>Destinataire :</strong> {tx.to}
          </Typography>
          <Typography sx={{ color: "white", wordBreak: "break-all" }}>
            <strong>Hash :</strong> {tx.transactionHash}
          </Typography>
          <Typography sx={{ color: "white" }}>
            <strong>Bloc :</strong> {tx.blockNumber}
          </Typography>
          <Typography sx={{ color: "white" }}>
            <strong>Nonce :</strong> {tx.nonce}
          </Typography>
          <Typography sx={{ color: "white" }}>
            <strong>Gas utilisé :</strong> {tx.gasUsed}
          </Typography>
          <Typography sx={{ color: "white" }}>
            <strong>Statut :</strong> {tx.status ? "Succès" : "Échec"}
          </Typography>
          <Typography sx={{ color: "white" }}>
            <strong>Fonction appelée :</strong> {tx.functionName || "addition2(uint,uint)"}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}

export default TransactionInfo;