import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#090b1a,#0d1025,#001d3d)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "30px"
      }}
    >

    

      <h1
        style={{
          fontSize: "60px",
          marginBottom: "20px"
        }}
      >
        dApp Blockchain &
        <span style={{ color: "#7c4dff" }}>
          {" "}Solidity
        </span>
      </h1>

      <h2
        style={{
          fontWeight: "normal",
          marginBottom: "30px"
        }}
      >
        8 exercices interactifs
      </h2>

      <p
        style={{
          maxWidth: "800px",
          lineHeight: "1.8",
          marginBottom: "40px"
        }}
      >
        Une application décentralisée permettant
        d'exécuter, tester et visualiser les exercices
        Solidity directement depuis ReactJS.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px"
        }}
      >

        <button
          onClick={() =>
            navigate("/exercices")
          }
          style={{
            background:
              "linear-gradient(45deg,#7c4dff,#c158ff)",
            color: "white",
            border: "none",
            padding: "15px 30px",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "18px"
          }}
        >
          Explorer les TP →
        </button>

        <a
          href="https://docs.soliditylang.org"
          target="_blank"
          rel="noreferrer"
          style={{
            color: "white",
            textDecoration: "none",
            border:
              "1px solid rgba(255,255,255,0.2)",
            padding: "15px 30px",
            borderRadius: "12px"
          }}
        >
          Documentation Solidity
        </a>

      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "60px"
        }}
      >

        <div className="badge">
          📦 8 Smart Contracts
        </div>

        <div className="badge">
          ⛓ Ganache
        </div>

        <div className="badge">
          ⚛ ReactJS
        </div>

      </div>

    </div>
  );
}

export default Home;