// import React from "react";
// import { ueState } from "react";
// import axios from axios;

// function Table1() {
//     const[name, setName] = useState("");
//     const[user, setUser] = useState("");
//     const API_URL = "https://jsonplaceholder.typicode.com/users";

//     const fetchData = async()=> {
//         const res = await axios.get(API_URL)
//         .then((res) => setUser(res.data))
//     };

//     useEffect(() => {
//         fetchData();
//     }, []);

//     return (
//         <div>
//             <label>name</label>
//             <input type="text" /> <br />
//             <button>Add</button>
//             <button>Update</button>
//             <table>
//                 <thread>
//                     <tr>
//                         <th>id</th>
//                         <th>name</th>
//                         <th>userName</th>
//                         <th>action</th>
//                     </tr>
//                 </thread>
//                 <tbody>
//                     {user.map(item)=> (
//                     <tr key {item.id}>
//                     <td> {item id} </td>
//                     <td> {item.name}</td>
//                     <td> {item.username} </td>
//                     </tr>
//                 </tbody>
//             </table>
//         </div>
//     )
// }

// const handleAdd = async()=>
// {
//     const useradd={
//         name:name,
//         username:username,
//     }
//     const res = await axios.post(API_URL,useradd)
//     setUser([...user,res.data])
//     alert("done")
//     setTimeout(()=>{
//         setUserName("");
//     },5000);
//     setuserName("")
//     setName("")
// };


// {/* delete */}
// const handleDelete = async(id)=>
// {
//      const res = await axios.delete('${API_URL}/${id}')
//      setUser(user.filter((users) => users.id !== id));
//      alert("Deleted")
// }


// const handleEdit = (item)=>
// {
//     setName(item,name)
//     setuserName(item.username)
// }

// useEffect(() => {
//     fetchData();
// }, []);


// const handleUpdate =  async () => {
//     const user2 = {
//         name: name,
//         username: username,
//     };
    
//     const res = await axios.put('${API_URL}/${editId}', user2);

//     setUser(
//         user.map((users) =>
//          user.id === editId
//            ? {...users,name:name, username: username }
//         : users,
//     ),
// );
// setName("");
// }



import { useState, useEffect } from "react";
import axios from "axios";

function Table1() {

    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [user, setUser] = useState([]);
    const [editId, setEditId] = useState(null);

    const API_URL = "https://jsonplaceholder.typicode.com/users";

    // Fetch data
    const fetchData = async () => {
        try {
            const res = await axios.get(API_URL);
            setUser(res.data);
        }
        catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Add user
    const handleAdd = async () => {

        if (!name || !username) {
            alert("Please enter name and username");
            return;
        }

        try {
            const useradd = {
                name: name,
                username: username
            };

            const res = await axios.post(API_URL, useradd);

            setUser([...user, res.data]);

            setName("");
            setUsername("");

            alert("User Added");
        }
        catch (error) {
            console.log(error);
        }
    };

    // Delete user
    const handleDelete = async (id) => {

        try {
            await axios.delete(`${API_URL}/${id}`);

            setUser(user.filter((item) => item.id !== id));

            alert("User Deleted");
        }
        catch (error) {
            console.log(error);
        }
    };

    // Edit user
    const handleEdit = (item) => {
        setName(item.name);
        setUsername(item.username);
        setEditId(item.id);
    };

    // Update user
    const handleUpdate = async () => {

        if (!name || !username) {
            alert("Please enter name and username");
            return;
        }

        try {
            const user2 = {
                name: name,
                username: username
            };

            await axios.put(`${API_URL}/${editId}`, user2);

            setUser(
                user.map((item) =>
                    item.id === editId
                        ? { ...item, name: name, username: username }
                        : item
                )
            );

            setName("");
            setUsername("");
            setEditId(null);

            alert("User Updated");
        }
        catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="table-container">

            <h1>User Management</h1>

            <label>Name</label>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
            />

            <label>Username</label>
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
            />

            <button onClick={handleAdd}>Add</button>

            <button
                onClick={handleUpdate}
                disabled={editId === null}
            >
                Update
            </button>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {user.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.username}</td>

                            <td>
                                <button onClick={() => handleEdit(item)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(item.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default Table1;
