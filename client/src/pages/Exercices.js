import { useNavigate } from "react-router-dom";

function Exercices() {

  const navigate = useNavigate();

  const exercices = [
    {
      id: 1,
      title: "Addition de nombres",
      desc: "Addition de deux variables"
    },
    {
      id: 2,
      title: "Conversion Ether ↔ Wei",
      desc: "Cryptomonnaies"
    },
    {
      id: 3,
      title: "Chaînes de caractères",
      desc: "Manipulation des strings"
    },
    {
      id: 4,
      title: "Nombre positif",
      desc: "Tester le signe d’un nombre"
    },
    {
      id: 5,
      title: "Parité",
      desc: "Nombre pair ou impair"
    },
    {
      id: 6,
      title: "Gestion des tableaux",
      desc: "Arrays Solidity"
    },
    {
      id: 7,
      title: "Rectangle & Héritage",
      desc: "POO Solidity"
    },
    {
      id: 8,
      title: "Payment",
      desc: "msg.sender & msg.value"
    }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#090b1a,#0d1025,#001d3d)",
        padding: "40px"
      }}
    >

      {/* BOUTON ACCUEIL */}

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "20px"
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            background:
              "linear-gradient(45deg,#7c4dff,#c158ff)",
            border: "none",
            color: "white",
            padding: "12px 20px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "15px"
          }}
        >
          🏠 Accueil
        </button>
      </div>

      {/* TITRE */}

      <h1
        style={{
          color: "white",
          textAlign: "center",
          marginBottom: "15px",
          fontSize: "42px"
        }}
      >
        Liste des Exercices
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#ccc",
          marginBottom: "50px",
          fontSize: "18px"
        }}
      >
        Sélectionnez un exercice pour commencer
      </p>

      {/* CARTES */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "25px"
        }}
      >

        {exercices.map((tp) => (

          <div
            key={tp.id}
            style={{
              background:
                "rgba(255,255,255,0.05)",
              border:
                "1px solid rgba(124,77,255,.4)",
              borderRadius: "20px",
              padding: "25px",
              color: "white",
              transition: "0.3s",
              boxShadow:
                "0px 0px 15px rgba(124,77,255,.2)"
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >

              <span
                style={{
                  background:
                    "linear-gradient(45deg,#7c4dff,#c158ff)",
                  padding: "8px 14px",
                  borderRadius: "10px",
                  fontWeight: "bold"
                }}
              >
                Exercice {tp.id.toString().padStart(2, "0")}
              </span>

            </div>

            <h2
              style={{
                marginTop: "20px"
              }}
            >
              {tp.title}
            </h2>

            <p
              style={{
                color: "#ccc",
                minHeight: "40px"
              }}
            >
              {tp.desc}
            </p>

            <button
              onClick={() =>
                navigate(`/exercice${tp.id}`)
              }
              style={{
                marginTop: "20px",
                background:
                  "linear-gradient(45deg,#7c4dff,#c158ff)",
                border: "none",
                color: "white",
                padding: "12px 20px",
                borderRadius: "10px",
                cursor: "pointer",
                width: "100%",
                fontWeight: "bold"
              }}
            >
              Ouvrir →
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Exercices;