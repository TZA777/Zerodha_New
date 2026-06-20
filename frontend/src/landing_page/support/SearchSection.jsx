export default function SearchSection() {
  return (
    <>
      <div className="p-5 bg-light ">
        <div className="d-flex justify-content-between text-muted">
          <h1>Support Portal</h1>
          <div className="py-2">
            <button type="button" className="btn btn-primary ">
              My tickets
            </button>
          </div>
        </div>

        <div className="input-group mb-3 ">
          <span className="input-group-text d-flex align-items-center justify-content-center p-3 text-muted" id="basic-addon1">
            <i className="fa-solid fa-magnifying-glass" style={{fontSize:"1rem"}}></i>
          </span>
          <input
            type="text"
            className="form-control "
            placeholder="Eg: How do I open my account, How do i active F&O..."
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </div>
      </div>
    </>
  );
}
