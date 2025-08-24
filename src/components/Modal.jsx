import Button from "./Button";
const Modal = ({ submitted, rating, closeModal }) => {
  return (
    submitted && (
      <div className="modal-overlay">
        <div className="modal">
          <h2>Thank you</h2>
          <p>
            You rated us {rating} star{rating > 1 ? "s" : ""}
          </p>
          <Button className="close-btn" onClick={closeModal}>
            Close
          </Button>
        </div>
      </div>
    )
  );
};

export default Modal;
