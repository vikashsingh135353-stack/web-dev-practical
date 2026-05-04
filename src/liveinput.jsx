import { useState } from "react";

function Liveinput() {
    const [name, setName] = useState("");

    return (
        <div>
            <h2>Enter your name</h2>
            <input
            type = "text"
            value = {name}
            onChange = {(e) => setName(e.target.value)}
            placeholder="type your name"
            />
            <p>Your name is: {name}</p>
        </div>

    );
}
export default Liveinput;