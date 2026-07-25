import { useEffect, useState } from "react";
import axios from "axios";

function SellerDashboard() {

    const [auctions, setAuctions] = useState([]);

    const [form, setForm] = useState({

        title: "",

        description: "",

        category: "",

        price: "",

        time: "",

        image: null

    });

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {

        loadAuctions();

    }, []);

    const loadAuctions = async () => {

        const res = await axios.get(

            "http://localhost:5000/api/auctions"

        );

        setAuctions(res.data);

    };

    const changeHandler = (e) => {

        if (e.target.name === "image") {

            setForm({

                ...form,

                image: e.target.files[0]

            });

        }

        else {

            setForm({

                ...form,

                [e.target.name]: e.target.value

            });

        }

    };
const submitAuction = async (e) => {

    e.preventDefault();

    const data = new FormData();

    data.append("title", form.title);
    data.append("description", form.description);
    data.append("category", form.category);
    data.append("price", form.price);
    data.append("time", form.time);

    if (form.image) {
        data.append("image", form.image);
    }

    try {

        if (editingId) {

            await axios.put(

                `http://localhost:5000/api/auctions/${editingId}`,

                data,

                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }

            );

            alert("Auction Updated Successfully");

        } else {

            await axios.post(

                "http://localhost:5000/api/auctions",

                data,

                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }

            );

            alert("Auction Created Successfully");

        }

        setForm({

            title: "",

            description: "",

            category: "",

            price: "",

            time: "",

            image: null

        });

        setEditingId(null);

        loadAuctions();

    }

    catch (err) {

        console.log(err);

        alert("Operation Failed");

    }

};
const deleteAuction = async (id) => {

    if (!window.confirm("Delete this auction?")) {

        return;

    }

    try {

        await axios.delete(

            `http://localhost:5000/api/auctions/${id}`

        );

        alert("Auction Deleted Successfully");

        loadAuctions();

    }

    catch (err) {

        console.log(err);

        alert("Delete Failed");

    }

};
const editAuction = (item) => {

    setEditingId(item.id);

    setForm({

        title: item.title,

        description: item.description,

        category: item.category,

        price: item.price,

        time: item.time,

        image: null

    });

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};
return (

<div
style={{
    padding: "30px",
    background: "#f4f7fc",
    minHeight: "100vh"
}}
>

<h1
style={{
    textAlign: "center",
    color: "#2563eb",
    marginBottom: "30px"
}}
>

Seller Dashboard

</h1>

<div
style={{
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "20px",
    marginBottom: "30px"
}}
>

<div style={cardStyle}>
    <h2>{auctions.length}</h2>
    <p>Total Auctions</p>
</div>

<div style={cardStyle}>
    <h2>
        {
            auctions.filter(
                a => a.status === "Live"
            ).length
        }
    </h2>
    <p>Live Auctions</p>
</div>

<div style={cardStyle}>
    <h2>₹0</h2>
    <p>Total Revenue</p>
</div>

</div>

<form
onSubmit={submitAuction}
style={formStyle}
>

<h2>

{

editingId

?

"Update Auction"

:

"Create Auction"

}

</h2>

<input
type="text"
name="title"
placeholder="Title"
value={form.title}
onChange={changeHandler}
style={inputStyle}
/>

<textarea
name="description"
placeholder="Description"
value={form.description}
onChange={changeHandler}
style={inputStyle}
/>

<input
type="text"
name="category"
placeholder="Category"
value={form.category}
onChange={changeHandler}
style={inputStyle}
/>

<input
type="number"
name="price"
placeholder="Starting Price"
value={form.price}
onChange={changeHandler}
style={inputStyle}
/>

<input
type="datetime-local"
name="time"
value={form.time}
onChange={changeHandler}
style={inputStyle}
/>

<input
type="file"
name="image"
onChange={changeHandler}
/>

<button
style={buttonStyle}
>

{

editingId

?

"Update Auction"

:

"Create Auction"

}

</button>

</form>
<h2
style={{
    marginTop: "40px",
    marginBottom: "20px"
}}
>

Your Auctions

</h2>

<table
style={{
    width: "100%",
    borderCollapse: "collapse",
    background: "white",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 5px 15px rgba(0,0,0,.1)"
}}
>

<thead>

<tr
style={{
    background: "#2563eb",
    color: "white"
}}
>

<th style={thStyle}>Image</th>

<th style={thStyle}>Title</th>

<th style={thStyle}>Category</th>

<th style={thStyle}>Price</th>

<th style={thStyle}>Status</th>

<th style={thStyle}>Actions</th>

</tr>

</thead>

<tbody>

{

auctions.map((item) => (

<tr key={item.id}>

<td style={tdStyle}>

<img

src={`http://localhost:5000${item.image}`}

alt=""

style={{

width: "80px",

height: "60px",

objectFit: "cover",

borderRadius: "8px"

}}

/>

</td>

<td style={tdStyle}>{item.title}</td>

<td style={tdStyle}>{item.category}</td>

<td style={tdStyle}>₹ {item.price}</td>

<td style={tdStyle}>{item.status}</td>

<td style={tdStyle}>

<button

onClick={() => editAuction(item)}

style={{

background: "#10b981",

color: "white",

border: "none",

padding: "8px 12px",

borderRadius: "6px",

marginRight: "10px",

cursor: "pointer"

}}

>

Edit

</button>

<button

onClick={() => deleteAuction(item.id)}

style={{

background: "#ef4444",

color: "white",

border: "none",

padding: "8px 12px",

borderRadius: "6px",

cursor: "pointer"

}}

>

Delete

</button>

</td>

</tr>

))

}

</tbody>

</table>

</div>
);
}
const cardStyle = {

    background: "white",

    padding: "20px",

    borderRadius: "12px",

    textAlign: "center",

    boxShadow: "0 5px 15px rgba(0,0,0,.1)"

};

const formStyle = {

    background: "white",

    padding: "25px",

    borderRadius: "12px",

    display: "flex",

    flexDirection: "column",

    gap: "15px",

    boxShadow: "0 5px 15px rgba(0,0,0,.1)"

};

const inputStyle = {

    padding: "12px",

    borderRadius: "8px",

    border: "1px solid #ccc",

    fontSize: "16px"

};

const buttonStyle = {

    padding: "12px",

    background: "#2563eb",

    color: "white",

    border: "none",

    borderRadius: "8px",

    cursor: "pointer",

    fontSize: "16px"

};

const thStyle = {

    padding: "15px"

};

const tdStyle = {

    padding: "15px",

    textAlign: "center",

    borderBottom: "1px solid #eee"

};

export default SellerDashboard;