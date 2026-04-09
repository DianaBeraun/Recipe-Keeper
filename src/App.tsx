import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import AddRecipe from "./pages/AddRecipe";
import EditRecipe from "./components/EditRecipe";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
  
  // Main App component with routing and layout //
function App() { 
  return (
    <Router>  {/* Router wraps the entire app for navigation */} 
      {/* Flex layout to keep footer at the bottom */}
      <div className="d-flex flex-column min-vh-100">

        {/* Navigation bar visible on all pages */}
        <Navbar />
          {/* Main content container */}
        <div className="container mt-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} /> //Route for home page//
            <Route path="/recipes" element={<Recipes />} /> // Route to display all recipes//
            <Route path="/add" element={<AddRecipe />} /> //Route add new recipes//
            <Route path="/edit/:id" element={<EditRecipe />} /> //Route to edit existing recipes using its ID//  
          </Routes>
        </div>

        {/* Footer visible on all pages and always stays at bottom */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;


