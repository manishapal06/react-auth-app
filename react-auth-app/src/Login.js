import React, {useState} from "react";
function Login() {
    const [email, setEmail]=useState("");
    const [password, setPassword]=
    useState("");
    const [message, setMessage]=
    useState("");
    const [token, setToken]= useState("");
    const [loading, setLoading]= useState(false);
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        try{
            const response =await fetch{
                "https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/login",
                {
                    method: "POST",
                    headers :{
                        "Content-Type": "application/json"
                    },
                    body:JSON.stringify({
                        email,
                        password
                    })
                }
            };
            const data = await response.json();
            if(response.ok){
                setToken(data.token);
                setMessage("Login successful");
            }else{
                setMessage("Invalid credentials");
            }
        } catch (error){
            setMessage("Something went wrong");
        }finally{
            setLoading(false);
        }
    };
    return (
        <div style={{maxWidth: "400px",margin: "auto"}}>
            <h2>User Login</h2>
            <form onSubmit={handleLogin}>
                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>
                    setEmail(e.target.value)}
                    required
                    style={{width: "100%",padding: "8px", marginbottom: "10px"}}
                    />
                    <input
                    type="password"
                    placeholder="Password"
                value={password}
                onChange={(e)=>
                    setEmail(e.target.value)}
                    required
                    style={{width: "100%",padding: "8px", marginbottom: "10px"}}
                    />
                    <button
                    type="submit"
                    disabled={loading}
                    style={{ width: "100%" , padding: "8px"}}
                    >
                        {loading ? "Logging in..." : "Login"}

                    </button>
                
            </form>
            {message && <p>{message}</p>}
            {token && (
                <div>
                    <h4>Auth Token:</h4>
                    <p style={{wordBreak: "break-all"}}>{token}</p>
                    </div>
            )}
        </div>
    );
}
export default Logi