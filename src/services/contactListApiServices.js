import apiService from "../api/apiService"

//  add contsct call by form
export const addContactAPI = async (contactData)=>{
return await  apiService("POST",`/contactList`,contactData)
}

export const getContactsAPI = async () => {          
  return await apiService("GET", `/contactList`)    
}

export const deleteContactsAPI = async (id) => {          
  return await apiService("DELETE", `/contactList/${id}`,{})    
}

export const editContactsAPI = async (id,updateDetails) => {          
  return await apiService("PUT", `/contactList/${id}`,updateDetails)    
}

