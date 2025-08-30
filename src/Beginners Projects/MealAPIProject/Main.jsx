import { useState, useEffect } from "react";
import axios from "axios";
import "./style.css"

const Main = () => {
  const [data, setdata] = useState([]);

  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
      .then((res) => {
        console.log(res.data)
        setdata(res.data.meals);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const ItemList = data.map(({strMeal, strMealThumb, idMeal}) => {
    return (
    <section className="card">
        <img src={strMealThumb}/>
        <section className="content">
            <p>{strMeal}</p>
            <p>#{idMeal}</p>
        </section>
    </section>)
  })
  return <div className="items-container">{ItemList}</div>;
};

export default Main;
