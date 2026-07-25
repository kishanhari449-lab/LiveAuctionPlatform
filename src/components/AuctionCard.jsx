import { useNavigate } from "react-router-dom";

function AuctionCard({
  id,
  title,
  price,
  time,
  image,
  category,
}) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        width: "330px",
        background: "rgba(255,255,255,0.12)",
        backdropFilter: "blur(18px)",
        borderRadius: "22px",
        overflow: "hidden",
        boxShadow: "0 20px 40px rgba(0,0,0,.35)",
        margin: "20px",
        color: "white",
        transition: "0.35s",
        cursor: "pointer",
        border: "1px solid rgba(255,255,255,.15)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "translateY(-15px) rotateX(8deg) rotateY(-8deg)";
      }}
      onMouseLeave={(e) => {
      e.currentTarget.style.transform=
      "translateY(0px) rotateX(0deg) rotateY(0deg)"; 
      
      }}
    >
      <div style={{ position: "relative" }}>
        <img
          src={
            image
              ? `http://localhost:5000${image}`
              : "https://placehold.co/600x400?text=No+Image"
          }
          alt={title}
          onError={(e) => {
            e.target.src =
              "https://placehold.co/600x400?text=No+Image";
          }}
          style={{
            width: "100%",
            height: "220px",
            objectFit: "cover",
          }}
        />

        <span
          style={{
            position: "absolute",
            top: "15px",
            left: "15px",
            background: "#22c55e",
            color: "white",
            padding: "6px 12px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: "bold",
          }}
        >
          ● LIVE
        </span>
      </div>

      <div style={{ padding: "20px" }}>
        <span
          style={{
            background: "#2563eb",
            padding: "6px 14px",
            borderRadius: "20px",
            fontSize: "13px",
          }}
        >
          {category || "General"}
        </span>

        <h2
          style={{
            marginTop: "15px",
            minHeight: "55px",
          }}
        >
          {title}
        </h2>

        <h1
          style={{
            color: "#facc15",
            margin: "15px 0",
            fontSize: "30px",
          }}
        >
          ₹{Number(price).toLocaleString("en-IN")}
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            marginBottom: "20px",
          }}
        >
          ⏰ Ends: <br />
          {time}
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/auction/${id}`);
          }}
          style={{
            width: "100%",
            padding: "15px",
            border: "none",
            borderRadius: "12px",
            background:
              "linear-gradient(90deg,#2563eb,#7c3aed)",
            color: "white",
            fontSize: "17px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          View Auction →
        </button>
      </div>
    </div>
  );
}

export default AuctionCard;