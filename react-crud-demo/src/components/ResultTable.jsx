import React, { useState, useEffect } from "react";

function ResultTable({ keyword, user, onAdded }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            });
    }, []);

    // Thêm user mới
    useEffect(() => {
        if (user) {
            setUsers((prev) => [...prev, { ...user, id: prev.length + 1 }]);
            onAdded();
        }
    }, [user]);

    const filteredUsers = users.filter(
        (u) =>
            u.name.toLowerCase().includes(keyword.toLowerCase()) ||
            u.username.toLowerCase().includes(keyword.toLowerCase())
    );

    const editUser = (u) => {
        setEditing({ ...u, address: { ...u.address } });
    };

    const handleEditChange = (field, value) => {
        if (["street", "suite", "city"].includes(field)) {
            setEditing((prev) => ({
                ...prev,
                address: { ...prev.address, [field]: value },
            }));
        } else {
            setEditing((prev) => ({ ...prev, [field]: value }));
        }
    };

    const saveUser = () => {
        setUsers((prev) =>
            prev.map((u) => (u.id === editing.id ? editing : u))
        );
        setEditing(null);
    };

    const removeUser = (id) => {
        setUsers((prev) => prev.filter((u) => u.id !== id));
    };

    if (loading) return <p>Loading...</p>;

    return (
        <div className="result-table">
            <table border="1" cellPadding="5">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.map((u) => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>{u.name}</td>
                            <td>{u.username}</td>
                            <td>{u.email}</td>
                            <td>{u.address.city}</td>
                            <td>
                                <button onClick={() => editUser(u)}>Sửa</button>
                                <button onClick={() => removeUser(u.id)}>
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {editing && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h4>Sửa người dùng</h4>
                        <label>Name:</label>
                        <input
                            value={editing.name}
                            onChange={(e) =>
                                handleEditChange("name", e.target.value)
                            }
                        />
                        <label>Username:</label>
                        <input
                            value={editing.username}
                            onChange={(e) =>
                                handleEditChange("username", e.target.value)
                            }
                        />
                        <label>Email:</label>
                        <input
                            value={editing.email}
                            onChange={(e) =>
                                handleEditChange("email", e.target.value)
                            }
                        />
                        <label>Street:</label>
                        <input
                            value={editing.address.street}
                            onChange={(e) =>
                                handleEditChange("street", e.target.value)
                            }
                        />
                        <label>Suite:</label>
                        <input
                            value={editing.address.suite}
                            onChange={(e) =>
                                handleEditChange("suite", e.target.value)
                            }
                        />
                        <label>City:</label>
                        <input
                            value={editing.address.city}
                            onChange={(e) =>
                                handleEditChange("city", e.target.value)
                            }
                        />
                        <label>Phone:</label>
                        <input
                            value={editing.phone}
                            onChange={(e) =>
                                handleEditChange("phone", e.target.value)
                            }
                        />
                        <label>Website:</label>
                        <input
                            value={editing.website}
                            onChange={(e) =>
                                handleEditChange("website", e.target.value)
                            }
                        />
                        <button onClick={saveUser}>Lưu</button>
                        <button onClick={() => setEditing(null)}>Hủy</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ResultTable;
