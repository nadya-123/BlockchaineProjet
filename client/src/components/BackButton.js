import React from "react";
import { Button, Box } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link } from "react-router-dom";

function BackButton() {
  return (
    <Box sx={{ mb: 3 }}>
      <Button
        component={Link}
        to="/"
        startIcon={<ArrowBackIcon />}
        variant="contained"
        sx={{
          borderRadius: "14px",
          textTransform: "none",
          fontWeight: "bold",
          px: 3,
          py: 1.2,
          boxShadow: 3,
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateX(-5px) scale(1.03)",
            boxShadow: 6,
          },
          "&:active": {
            transform: "scale(0.98)",
          },
        }}
      >
        Retour au sommaire
      </Button>
    </Box>
  );
}

export default BackButton;