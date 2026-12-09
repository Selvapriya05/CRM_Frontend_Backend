import React from "react";
import { ueState } from "react";
import axios from axios;

function Table1() {
    const[name, setName] = useState("");
    const[user, setUser] = useState("");
    const API_URL = "https://jsonplaceholder.typicode.com/users";

    const fetchData = async()=> {
        const res = await axios.get(API_URL)
        .then((res) => setUser(res.data))
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
            <label>name</label>
            <input type="text" /> <br />
            <button>Add</button>
            <button>Update</button>
            <table>
                <thread>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>userName</th>
                        <th>action</th>
                    </tr>
                </thread>
                <tbody>
                    {user.map(item)=> (
                </tbody>
            </table>
        </div>
    )
    

}




  <tr key {item.id}>
  <td> {item id} </td>
  <td> {item.name}</td>
  <td> {item.username} </td>
  <td>
    <button> edit</button>
    <button>delete</button>
  </td>
  </tr>
)}