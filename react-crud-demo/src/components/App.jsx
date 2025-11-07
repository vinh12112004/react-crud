import React, { useState } from "react";
import SearchForm from "./SearchForm.jsx";
import AddUser from "./AddUser.jsx";
import ResultTable from "./ResultTable.jsx";
import "./App.css";
function App() {
    const [kw, setKeyword] = useState("");
    const [newUser, setNewUser] = useState(null);

    return (
        <div className="container">
            <h1>Quản lý người dùng</h1>
            <SearchForm onChangeValue={setKeyword} />
            <AddUser onAdd={setNewUser} />
            <ResultTable
                keyword={kw}
                user={newUser}
                onAdded={() => setNewUser(null)}
            />
        </div>
    );
}

export default App;
