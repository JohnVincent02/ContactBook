import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { MdAlternateEmail } from "react-icons/md";

import { FaHome } from "react-icons/fa";
import { LiaIndustrySolid } from "react-icons/lia";

import { FaPhoneAlt } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { deleteContactsAPI, getContactsAPI } from '../services/contactListApiServices';
import Edit from '../components/Edit';

function ContactList() {

  const [ contactData, setContactData] = useState([])

  const getContacts = async () => {
    try {
      const response = await getContactsAPI()
      setContactData(response.data)
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getContacts()
  }, [])

  const removeDownload = async (id)=>{
await deleteContactsAPI(id)
getContacts()

  }

  return (
    <div className='container mt-5'>

      {contactData?.length > 0 ? (
        contactData.map((contact) => (
          <Card key={contact?.id} sx={{ minWidth: 275, mb: 2 }}>

            <CardContent>
              <Typography variant="h5">
                 {contact.firstName} {contact.lastName}
              </Typography>

              <Typography>
                <FaPhoneAlt /> <b>:</b>{contact.phoneNumber}
              </Typography>

              <Typography><MdAlternateEmail /><b>:</b> {contact.email}</Typography>
              <Typography><FaHome /><b>:</b> {contact?.address}</Typography>
              <Typography><LiaIndustrySolid /><b>:</b> {contact?.company}</Typography>
              
            </CardContent>

            <CardActions>
  
<Edit contact={contact} contactData={contactData} setContactData={setContactData} />

              <button onClick={()=>removeDownload(contact?.id)} className='btn fs-5 text-danger'><FaXmark /></button>
            </CardActions>

          </Card>
        ))
      ) : (
        <h4 className="text-center">No Contacts</h4>
      )}

    </div>
  )
}

export default ContactList;