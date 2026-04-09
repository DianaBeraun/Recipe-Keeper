import React from "react";

// Props for the AlertMessage component//
interface AlertMessageProps {
  message: string;  // The text to show inside the alert//
  type?: "success" | "danger" | "warning" | "info";   // Optional: alert type "Bootstrap style"//
  onClose: () => void;
}

// AlertMessage component to show messages like errors or success//
const AlertMessage: React.FC<AlertMessageProps> = ({ message, type = "info", onClose }) => {
  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {message}  
      <button type="button" className="btn-close" onClick={onClose}></button>  
    </div>
  );
};


// Export component to use in other parts of the app//
export default AlertMessage;