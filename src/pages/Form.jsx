import React, { useState } from "react";

import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { addContactAPI } from "../services/contactListApiServices";

function Form({contactData, setContactData}) {

  const [contacts, setContacts] = useState({

       firstName: "",
    lastName:"",
    phoneNumber:"",
    email:"",
    address:"",
    company:""
  })
 

const addContact = async () => {
  const { firstName, lastName, phoneNumber, email, address, company } = contacts;
  
  if (firstName && lastName && phoneNumber && email && address && company) {
    const response = await addContactAPI(contacts);
    console.log(response);
    
    if (response.status == 201) {
      alert("Contact added");
      window.location.reload();


    }
  } else {
    alert("Please Enter all details");
  }
};

  return (
    <div className="container mt-5 d-flex justify-content-center">
      
      <Box
        component="form"
        sx={{
          "& .MuiTextField-root": { m: 2, width: "100%" },
          width: "400px"
        }}
        noValidate
        autoComplete="off"
      >
        <h3 className="text-center mb-3">Add Contact</h3>

        <TextField
          required
         value={contacts.firstName}
         onChange={(e)=>
          setContacts({...contacts, firstName:e.target.value})
         }
          label="First Name"
          placeholder="Enter the First Name"
        />
           <TextField
           required
     
          value={contacts.lastName}
              onChange={(e)=>
          setContacts({...contacts, lastName:e.target.value})
         }
          label="Last Name"
          placeholder="Enter the Last Name"
        />


        <TextField
          required
                value={contacts.phoneNumber}
                    onChange={(e)=>
          setContacts({...contacts, phoneNumber:e.target.value})
         }
          label="Phone Number"
          placeholder="Enter the Phone Number"
        />

        <TextField
          required
                value={contacts.email}
                    onChange={(e)=>
          setContacts({...contacts, email:e.target.value})
         }
          label="Email"
          placeholder="Enter the Email"
        />
               <TextField
           required
                 value={contacts.address}
                     onChange={(e)=>
          setContacts({...contacts, address:e.target.value})
         }
          label="Address"
          placeholder="Enter the Address"
        />

                       <TextField
                       required
                             value={contacts.company}
                                 onChange={(e)=>
          setContacts({...contacts, company:e.target.value})
         }
          
          label="Company"
          placeholder="Enter Company/Work"
        />

        <Button onClick={addContact}
          variant="contained"
          fullWidth
          sx={{ m: 2,   textAlign: "center"}}
        >
          Submit
        </Button>
      </Box>

    </div>
  );
}

export default Form;