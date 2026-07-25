import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "buyer"
    });

    const changeHandler = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const registerUser = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(

                "http://localhost:5000/api/auth/register",

                form

            );

            alert(res.data.message);

            navigate("/login");

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Registration Failed"

            );

        }

    };

    return (

        <div style={styles.container}>

            <form
                style={styles.card}
                onSubmit={registerUser}
            >

                <h1 style={styles.logo}>
                    Live Auction
                </h1>

                <h2>Create Account</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={changeHandler}
                    style={styles.input}
                />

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

                <select
                    name="role"
                    value={form.role}
                    onChange={changeHandler}
                    style={styles.input}
                >

                    <option value="buyer">
                        Buyer
                    </option>

                    <option value="seller">
                        Seller
                    </option>

                </select>

                <button style={styles.button}>
                    Register
                </button>

                <p>

                    Already have an account?

                    <Link to="/login">
                        Login
                    </Link>

                </p>

            </form>

        </div>

    );

}

const styles = {

    container: {

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        height: "100vh",

        background:
            "linear-gradient(135deg,#0f172a,#2563eb)"

    },

    card: {

        width: "380px",

        background: "#fff",

        padding: "30px",

        borderRadius: "20px",

        display: "flex",

        flexDirection: "column",

        gap: "15px",

        boxShadow: "0 0 25px rgba(0,0,0,.3)"

    },

    logo: {

        textAlign: "center",

        color: "#2563eb"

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

export default Register;