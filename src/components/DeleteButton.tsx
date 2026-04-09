// Props type definition
type Props = {
  onDelete: () => void; // Function passed from parent component
};

// This component renders a delete button with confirmation
function DeleteButton({ onDelete }: Props) {

  // Handle click event
  const handleClick = () => {
    // Ask user for confirmation before deleting
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    // If user cancels, stop execution
    if (!confirmDelete) return;

    // Otherwise, call the delete function passed from parent
    onDelete();
  };

  return (
    <button className="btn btn-danger" onClick={handleClick}>
      Delete
    </button>
  );
}

export default DeleteButton;