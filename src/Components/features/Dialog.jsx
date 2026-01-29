import "../../App.css";
const Dialog = ({ children }) => {
  return (
    <div className="dialog-container"> 
      <div className="dialog-header">
        {children[0]}
      </div>
      <hr />
      <div className="dialog-body">
        {children[1]}
      </div>
      <hr />
      <div className="dialog-footer">
        {children[2]}
      </div>
    </div>
  );
};

export default Dialog;