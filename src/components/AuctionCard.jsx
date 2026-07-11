function AuctionCard({ title, price, time }) {
  return (
    <div 
        style ={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "20px",
      width: "220px",
      margin: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <h3>{title}</h3>

      <p><b>Current Bid:</b> ₹{price}</p>

      <p><b>Time Left:</b> {time}</p>

      <button>Place Bid</button>
    </div>
  );
}

export default AuctionCard;