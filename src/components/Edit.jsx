import React, { useEffect, useState } from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { BsPencil } from "react-icons/bs";
import TextField from "@mui/material/TextField";
import { editContactsAPI } from "../services/contactListApiServices";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

function Edit({ contact, contactData, setContactData }) {

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState({});

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // load selected contact
  useEffect(() => {
    if (contact) {
      setEditData(contact);
    }
  }, [contact]);

  const handleEditContact = async () => {
    const { firstName, lastName, phoneNumber, email, address, company } = editData;

    if (firstName && lastName && phoneNumber && email && address && company) {

      const response = await editContactsAPI(editData.id, editData);

      if (response.status == 200) {
        alert("Edited Successfully");

        const updatedList = contactData.map((item) =>
          item.id == editData.id ? response.data : item
        );

        setContactData(updatedList);
        handleClose();
      }

    } else {
      alert("Please enter all details");
    }
  };

  if (!editData) return null;

  return (
    <div>
      <Button onClick={handleOpen} className='btn fs-5 text-warning'>
        <BsPencil />
      </Button>

      <Modal open={open} onClose={handleClose} closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 500 } }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography variant="h6">Edit Contact</Typography>

            <TextField
              fullWidth margin="normal"
              value={editData.firstName || ""}
              onChange={(e) =>
                setEditData({ ...editData, firstName: e.target.value })
              }
              label="First Name"
            />

            <TextField
              fullWidth margin="normal"
              value={editData.lastName || ""}
              onChange={(e) =>
                setEditData({ ...editData, lastName: e.target.value })
              }
              label="Last Name"
            />

            <TextField
              fullWidth margin="normal"
              value={editData.phoneNumber || ""}
              onChange={(e) =>
                setEditData({ ...editData, phoneNumber: e.target.value })
              }
              label="Phone Number"
            />

            <TextField
              fullWidth margin="normal"
              value={editData.email || ""}
              onChange={(e) =>
                setEditData({ ...editData, email: e.target.value })
              }
              label="Email"
            />

            <TextField
              fullWidth margin="normal"
              value={editData.address || ""}
              onChange={(e) =>
                setEditData({ ...editData, address: e.target.value })
              }
              label="Address"
            />

            <TextField
              fullWidth margin="normal"
              value={editData.company || ""}
              onChange={(e) =>
                setEditData({ ...editData, company: e.target.value })
              }
              label="Company"
            />

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
              onClick={handleEditContact}
            >
              Update Contact
            </Button>

          </Box>
        </Fade>
      </Modal>
    </div>
  );
}

export default Edit;