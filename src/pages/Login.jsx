import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const changeHandler = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const loginUser = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                form
            );

            localStorage.setItem(
                "token",
                res.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            alert("Login Successful");

            if (res.data.user.role === "seller") {

                navigate("/seller");

            } else {

                navigate("/buyer");

            }

        }

        catch (err) {

            alert(
                err.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (

        <div style={styles.container}>

            <form
                onSubmit={loginUser}
                style={styles.card}
            >

                <h1 style={styles.title}>
                    Live Auction
                </h1>

                <h3>
                    Login
                </h3>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={changeHandler}
                    style={styles.input}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={changeHandler}
                    style={styles.input}
                />

                <button style={styles.button}>
                    Login
                </button>

            </form>

        </div>

    );

}

const styles = {

    container: {

        height: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        background:
            "linear-gradient(135deg,#0f172a,#1e3a8a)"

    },

    card: {

        background: "white",

        width: "350px",

        padding: "30px",

        borderRadius: "15px",

        display: "flex",

        flexDirection: "column",

        gap: "15px",

        boxShadow: "0 0 25px rgba(0,0,0,.3)"

    },

    title: {

        color: "#2563eb",

        textAlign: "center"

    },

    input: {

        padding: "12px",

        borderRadius: "8px",

        border: "1px solid gray"

    },

    button: {

        padding: "12px",

        background: "#2563eb",

        color: "white",

        border: "none",

        borderRadius: "8px",

        cursor: "pointer",

        fontSize: "16px"

    }

};

export default Login;