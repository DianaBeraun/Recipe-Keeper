//function Home() {
  //return (
    //<div className="text-center">
    //  <h1>Welcome to Recipe Keeper 🍳</h1>
    //  <p className="lead">Manage your favorite recipes easily!</p>
   // </div>
 // );
//}

//export default Home;


import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        minHeight: "80vh",
        backgroundColor: "#fff7f0", // soft warm background//
        padding: "50px 20px",
        borderRadius: "12px",
        margin: "40px auto",
        maxWidth: "800px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
      }}
    >
      {/* Image at the top */}
      <img
        src="https://e7.pngegg.com/pngimages/854/415/png-clipart-recipe-cooking-chef-dish-food-cooking-food-recipe-thumbnail.png"
        alt="Delicious Recipes"
        style={{
          width: "150px",
          height: "150px",
          objectFit: "cover",
          borderRadius: "50%",
          marginBottom: "25px",
          border: "4px solid #d9a066",
        }}
      />


      <h1 style={{ fontSize: "3rem", color: "#6f4e37", marginBottom: "20px" }}>
        Welcome to Recipe Keeper!🍳
      </h1>
      <p style={{ fontSize: "1.25rem", color: "#8c7b75", marginBottom: "30px" }}>
        Welcome to Recipe Keeper, a curated collection of tasty recipes for all occasions.
      </p>

      <div>
        <Link
          to="/recipes"
          className="btn"
          style={{
            backgroundColor: "#d9a066",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1rem",
            borderRadius: "8px",
            padding: "10px 20px",
            marginRight: "15px",
          }}
        >
          View Recipes
        </Link>

        <Link
          to="/add"
          className="btn"
          style={{
            backgroundColor: "#8c7b75",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1rem",
            borderRadius: "8px",
            padding: "10px 20px",
          }}
        >
          Add Your Recipe
        </Link>
      </div>
    </div>
  );
}