import React from "react";

const Footer: React.FC = () => {  // Footer component to display at the bottom of all pages//
  const year = new Date().getFullYear(); // Get the current year dynamically//

  return (  // Footer element with some Bootstrap styling//
    <footer className="bg-white text-dark py-3 mt-auto">
      <div className="container text-center">
        <p>© {year} Recipe Keeper. All rights reserved.</p>
      </div>
    </footer>
  );
};

// Export Footer so it can be used in App.tsx//
export default Footer;