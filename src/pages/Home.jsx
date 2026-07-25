import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Home() {

    const [auctions, setAuctions] = useState([]);

    useEffect(() => {

        loadAuctions();

    }, []);

    const loadAuctions = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/auctions"
            );

            setAuctions(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div style={styles.page}>

            <div style={styles.hero}>

                <h1 style={styles.heading}>
                    🔥 Live Auction Platform
                </h1>

                <p style={styles.subtitle}>
                    Buy • Sell • Bid in Real Time
                </p>

                <div>

                    <Link to="/login">
                        <button style={styles.btn}>
                            Login
                        </button>
                    </Link>

                    <Link to="/register">
                        <button
                            style={{
                                ...styles.btn,
                                marginLeft: 20,
                                background: "#10b981"
                            }}
                        >
                            Register
                        </button>
                    </Link>

                </div>

            </div>

            <h2 style={{ textAlign: "center", marginTop: 40 }}>
                Live Auctions
            </h2>

            <div style={styles.grid}>

                {

                    auctions.map((item) => (

                        <div
                            key={item.id}
                            style={styles.card}
                        >

                            <img
                                src={`http://localhost:5000${item.image}`}
                                alt=""
                                style={styles.image}
                            />

                            <h3>{item.title}</h3>

                            <p>{item.category}</p>

                            <h2 style={{ color: "#2563eb" }}>
                                ₹ {item.price}
                            </h2>

                            <p>
                                Ends :
                                {" "}
                                {item.time}
                            </p>

                            <Link
                                to={`/auction/${item.id}`}
                            >

                                <button style={styles.bidBtn}>
                                    View Auction
                                </button>

                            </Link>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

const styles = {

    page: {

        minHeight: "100vh",

        background: "#f3f4f6",

        paddingBottom: 40

    },

    hero: {

        background:
            "linear-gradient(135deg,#2563eb,#0f172a)",

        color: "white",

        textAlign: "center",

        padding: 60

    },

    heading: {

        fontSize: 45

    },

    subtitle: {

        fontSize: 22

    },

    btn: {

        padding: "12px 25px",

        fontSize: 18,

        border: "none",

        borderRadius: 8,

        cursor: "pointer",

        background: "#2563eb",

        color: "white"

    },

    grid: {

        display: "grid",

        gridTemplateColumns:
            "repeat(auto-fit,minmax(280px,1fr))",

        gap: 30,

        padding: 40

    },

    card: {

        background: "white",

        borderRadius: 15,

        padding: 15,

        boxShadow: "0 5px 20px rgba(0,0,0,.15)"

    },

    image: {

        width: "100%",

        height: 220,

        objectFit: "cover",

        borderRadius: 10

    },

    bidBtn: {

        width: "100%",

        padding: 12,

        marginTop: 10,

        background: "#2563eb",

        color: "white",

        border: "none",

        borderRadius: 8,

        cursor: "pointer"

    }

};

export default Home;