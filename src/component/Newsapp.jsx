import React, { useEffect, useState } from "react";
import Card from "./Card";

function Newsapp() {
  const API_KEY = "0388bffe0db94205a6113602192a59ce";

  const [search, setSearch] = useState("india");
  const [newsData, setnewsData] = useState(null);

  const getData = async () => {
    const response = await fetch(`
              https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`);
    const jsonData = await response.json();
    setnewsData(jsonData.articles);
  };

  const handleInput = (e) => {
    setSearch(e.target.value);
 
  };

  const userInput = (e) => {
setSearch(e.target.value);
  };

  useEffect(() => {
 
    getData();

  }, []);
  return (
    <div>
      <nav>
        <div>
          <h1>Trendy News</h1>
        </div>
        <ul>
          <a>All News</a>
          <a>Trending</a>
        </ul>
        <div className='searchBar'>
                <input type='text' placeholder='Search News' value={search} onChange={handleInput}/>
                <button onClick={getData}>Search</button>
            </div>
      </nav>

      <div>
        <p className="head">Stay Upddate with TrendingNews</p>
      </div>

      <div className="categoryBtn">
      <button onClick={userInput} value="sports">Sports</button>
            <button onClick={userInput} value="politics">Politics</button>
            <button onClick={userInput} value="entertainment">Entertainment</button>
            <button onClick={userInput} value="health">Health</button>
            <button onClick={userInput} value="fitness">Fitness</button>
      </div>
      <div>{newsData ? <Card data={newsData} /> : ""}</div>
    </div>
  );
}

export default Newsapp;
