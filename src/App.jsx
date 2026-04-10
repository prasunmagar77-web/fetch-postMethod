import axios from "axios";
import { useState } from "react";


const App = () => {
  const [cat, setCat] = useState([])
  const [data, setData] = useState({
    name: "",
    age: ""
  });

  const HandleInput = (e) => {
    const { name, value } = e.target;
    setData(prev => {
      return {
        ...prev, [name] : value
      }
    })
  }

  const fetchData = async () => {
    const res = await axios({
      url: "https://69a5c882885dcb6bd6a94cd8.mockapi.io/users",
      method: "GET",
    });
    setCat(res.data)
  };

  const Handlefetch = () => {
    fetchData();
  }

  const postData = () => {
    const res = axios({
      url:"https://69a5c882885dcb6bd6a94cd8.mockapi.io/users",
      method:"POST",
      data: data
    })
  }

  const handlePost = ()=> {
    postData()
  }


  return (
    <>
      <div className="flex justify-center">
        <div className="bg-blue-400 items-center flex flex-col justify-center">
          <input
            className="p-3 border"
            name="name"
            value={data.name}
            type="text"
            placeholder="Enter name...."
            onChange={HandleInput}

          />
          <br />
          <br />
          <input
            className="p-3 border"
            type="number"
            value={data.age}
            name="age"
            placeholder="Enter age...."
            onChange={HandleInput}
          />
          <br />
          <br />
          <button className="bg-black text-white px-4 cursor-pointer" onClick={Handlefetch}>
            Fetch
          </button>
          <br />
          <br />
          <button className="bg-black text-white px-4 cursor-pointer" onClick={handlePost}>
            Post
          </button>
          <br />
          <br />
          {cat.map((obj) => {
            return (
              <h1>{obj.name}</h1>
            )
          })}
        </div>
      </div>
    </>
  );
};

export default App;
