import React, { useState } from 'react'
import ValidatedForm from '../components/UserForm/ValidatedForm';
import ContactList from '../components/ContactList';

const ContactView = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  })
  const [contacts, setContacts] = useState([]);

  return (
    <div className='main'>
      <ValidatedForm className='userForm' setFormData={setFormData} formData={formData} setContacts={setContacts} />
      <ContactList className='contactList' contacts={contacts} />
    </div>
  )
}


export default ContactView