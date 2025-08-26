import React, { useState } from 'react'
import  "../styles/main.css"
import Card from './Card';
const Newsapp = () => {
  const API_KEY = "0d830b5680e64350a24b33f2dfb4458c";
  const [search, setSearch] = useState("VietNam")
  const [newsData, setNewsData] = useState(null)
  const getData = async() =>{
    const respond = await fetch(
      `https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`
    );
    const jsonData = await respond.json();
    console.log(jsonData)
    console.log(jsonData.articles)
    setNewsData(jsonData.articles)
  }
  const handleInput = (e) =>{
      console.log(e.target.value)
      setSearch(e.target.value)
  }
  return (
    <div>
      <nav>
        <div>
          <h1>News</h1>
        </div>
        <ul style={{ display: "flex", gap: "11px" }}>
          <a style={{ fontWeight: 600, fontSize: "17px" }}>All News</a>
          <a style={{ fontWeight: 600, fontSize: "17px" }}>Trending</a>
        </ul>
        <div className="searchBar">
          <input type="text" placeholder="Tìm kiếm" onChange={handleInput} />
          <button onClick={getData}>Tìm</button>
        </div>
      </nav>
      <div className="categoryBtn">
        <button value="sports">Thể thao</button>
        <button value="politics">Chính trị</button>
        <button value="entertainment">Giải trí</button>
        <button value="health">Sức khỏe</button>
        <button value="fitness">Y tế</button>
      </div>

      <div>{newsData ? <Card data={newsData} /> : null}</div>
    </div>
  );
}

export default Newsapp