import React, { useState } from "react";
import Button from "./components/Button/Button";
import Card from "./components/Card/Card";
import Modal from "./components/Modal/Modal";
import avatar from "./components/img/img_avatar2.png";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>React Components Library</h1>

      <Button label="Open Modal" onClick={() => setOpen(true)} />
      <Button label="Delete" type="danger" />

      <div style={{ display: "flex", justifyContent: "center", marginTop: "30px" }}>
        <Card
          title="Profile Card"
          description="This is a reusable Card component with an image."
          image={avatar}
        />
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Modal">
        <p>This is a reusable modal component.</p>
      </Modal>
    </div>
  );
}

export default App;
