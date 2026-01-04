import { useState } from "react";

function AddTenant() {
  const [tenant, setTenant] = useState({
    name: "",
    phone: "",
    room: "",
    bed: "",
  });

  function handleChange(e) {
    setTenant({ ...tenant, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Tenant saved (backend coming soon!)");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h3>Add Tenant</h3>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Name: </label>
          <input
            name="name"
            value={tenant.name}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Phone: </label>
          <input
            name="phone"
            value={tenant.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Room: </label>
          <input
            name="room"
            value={tenant.room}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Bed: </label>
          <input
            name="bed"
            value={tenant.bed}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Save Tenant</button>
      </form>
    </div>
  );
}

export default AddTenant;
