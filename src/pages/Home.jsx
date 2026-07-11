import Navbar from "../components/Navbar";
import AuctionCard from "../components/AuctionCard";

function Home() {
  const auctions = [
    {
      title: "Gaming Laptop",
      price: 50000,
      time: "01:20:35",
    },
    {
      title: "iPhone",
      price: 30000,
      time: "00:45:12",
    },
    {
      title: "Bike",
      price: 70000,
      time: "03:15:50",
    },
  ];

  return (
    <div>
      <Navbar />

      <h1 style={{ textAlign: "center" }}>
        Live Auctions
      </h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search Auctions"
        />

        <button>Search</button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {auctions.map((item, index) => (
          <AuctionCard
            key={index}
            title={item.title}
            price={item.price}
            time={item.time}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;