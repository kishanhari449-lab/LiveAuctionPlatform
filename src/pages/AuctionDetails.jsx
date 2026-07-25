import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function AuctionDetails() {

    const { id } = useParams();

    const [auction, setAuction] = useState(null);

    const [bidAmount, setBidAmount] = useState("");

    const [history, setHistory] = useState([]);

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    useEffect(() => {

        loadAuction();

        loadHistory();

        socket.emit("joinAuction", id);

        socket.on("newBid", (data) => {

            if (String(data.auctionId) === String(id)) {

                loadAuction();

                loadHistory();

            }

        });

        return () => {

            socket.off("newBid");

        };

    }, []);
const loadAuction = async () => {

    try {

        const res = await axios.get(

            `http://localhost:5000/api/auctions/${id}`

        );

        setAuction(res.data);

    }

    catch (err) {

        console.log(err);

    }

};

const loadHistory = async () => {

    try {

        const res = await axios.get(

            `http://localhost:5000/api/bids/${id}`

        );

        setHistory(res.data);

    }

    catch (err) {

        console.log(err);

    }

};
const placeBid = async () => {

    try {

        await axios.post(

            `http://localhost:5000/api/bid/${id}`,

            {

                user_id: user.id,

                bid: bidAmount

            }

        );

        setBidAmount("");

    }

    catch (err) {

        alert(

            err.response?.data?.message ||

            "Bid Failed"

        );

    }

};
const getRemainingTime = () => {

    if (!auction) return "Loading...";

    const endTime = new Date(auction.time).getTime();

    const now = new Date().getTime();

    const distance = endTime - now;

    if (distance <= 0) {

        return "Auction Ended";

    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        /
        1000
    );

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;

};
if (!auction) {

    return <h2>Loading...</h2>;

}

return (

<div
style={{
    padding:"40px",
    background:"#f5f5f5",
    minHeight:"100vh"
}}
>

<div
style={{
    display:"flex",
    gap:"40px"
}}
>

<div>

<img

src={`http://localhost:5000${auction.image}`}

alt=""

style={{
    width:"500px",
    borderRadius:"15px"
}}

/>

</div>

<div>

<h1>{auction.title}</h1>

<p>{auction.description}</p>

<h2>

Current Price :

₹ {auction.price}

</h2>

<h3>

Category :

{auction.category}

</h3>

<h3
style={{
color:"red"
}}
>

⏳

{getRemainingTime()}

</h3>

<input

type="number"

placeholder="Enter Bid"

value={bidAmount}

onChange={(e)=>setBidAmount(e.target.value)}

style={{

padding:"12px",

width:"250px",

marginTop:"20px"

}}

/>

<br/><br/>

<button

onClick={placeBid}

style={{

padding:"12px 25px",

background:"#2563eb",

color:"white",

border:"none",

borderRadius:"8px",

cursor:"pointer"

}}

>

Place Bid

</button>

</div>

</div>
<h2
style={{
marginTop:"50px"
}}
>

Bid History

</h2>

<table
border="1"
cellPadding="12"
style={{
width:"100%",
background:"white"
}}
>

<thead>

<tr>

<th>Bidder</th>

<th>Bid Amount</th>

<th>Time</th>

</tr>

</thead>

<tbody>

{

history.map((item)=>(

<tr
key={item.id}
>

<td>{item.name}</td>

<td>

₹ {item.bid_amount}

</td>

<td>

{item.bid_time}

</td>

</tr>

))

}

</tbody>

</table>
</div>
);
}
export default AuctionDetails;