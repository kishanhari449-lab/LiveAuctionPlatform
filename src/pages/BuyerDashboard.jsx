import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function BuyerDashboard() {

    const [auctions, setAuctions] = useState([]);

    const [search, setSearch] = useState("");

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
const filteredAuctions = auctions.filter((item) => {

    return (

        item.title
            .toLowerCase()
            .includes(search.toLowerCase())

    );

});
return (

<div
style={{
    background:"#eef2ff",
    minHeight:"100vh",
    padding:"30px"
}}
>

<h1
style={{
textAlign:"center",
marginBottom:"30px"
}}
>

🛒 Buyer Dashboard

</h1>

<input

type="text"

placeholder="Search Auction"

value={search}

onChange={(e)=>setSearch(e.target.value)}

style={{

width:"100%",

padding:"15px",

fontSize:"18px",

borderRadius:"10px",

border:"1px solid gray",

marginBottom:"30px"

}}

/>

<div
style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",
gap:"25px"
}}
>
{

filteredAuctions.map((item)=>(

<div

key={item.id}

style={{

background:"white",

padding:"15px",

borderRadius:"15px",

boxShadow:"0 5px 15px rgba(0,0,0,.15)"

}}

>

<img

src={`http://localhost:5000${item.image}`}

alt=""

style={{

width:"100%",

height:"220px",

objectFit:"cover",

borderRadius:"10px"

}}

/>

<h2>{item.title}</h2>

<p>{item.category}</p>

<h2
style={{
color:"#2563eb"
}}
>

₹ {item.price}

</h2>

<Link to={`/auction/${item.id}`}>
<button

style={{

width:"100%",

padding:"12px",

background:"#2563eb",

color:"white",

border:"none",

borderRadius:"8px",

cursor:"pointer"

}}

>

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

export default BuyerDashboard;