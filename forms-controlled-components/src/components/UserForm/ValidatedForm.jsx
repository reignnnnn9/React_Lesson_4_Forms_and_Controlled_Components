import React, { useState } from 'react'

const ValidatedForm = ({setFormData, formData, setContacts}) => {
    const [errors, setErrors] = useState({})

    const validateField = (name, value) => {
        const emailPattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

        switch (name) {
            case 'email':
                return emailPattern.test(value) ? '' : 'Invalid Email Format';
            case 'name': // check that there are two names in the name field (First Last)
                return value.includes(' ') ? '': 'Must include first and last name';
            case 'phone': // check if a phone number, using regex
                return /^\d{10}$/.test(value) ? '': /^\d{3}-\d{3}-\d{4}$/.test(value) ? '' : 'Invalid Phone';
            case 'password':
                return value.length >= 8 ? '' : 'Password must be at least 8 characters long';
            default:
                return '';
        }
    }

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prevData => ({...prevData, [name]: value}))

        const error = validateField(name, value);
        setErrors(prevData => ({...prevData, [name]: error}))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setContacts(prevData => [...prevData, formData]);
        setFormData({
            name: '',
            phone: '',
            email: '',
            password: ''
        })
    }


  return (
    <div className='container d-flex flex-column justify-content-center'>
        
        <form action="" className='row mt-5 mx-auto text-light bg-dark p-4 rounded' onSubmit={handleSubmit}>
        <div className="form-group">
                <label htmlFor="">Name: </label>
                <input 
                    type="text"
                    name='name' 
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? 'error form-control' : 'form-control'}
                />
                {errors.name && <span className='text-danger'>{errors.name}</span>}
            </div>
            <div className="form-group">
                <label htmlFor="">Email: </label>
                <input 
                    type="email"
                    name='email' 
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'error form-control' : 'form-control'}
                />
                {errors.email && <span className='text-danger'>{errors.email}</span>}
            </div>
            <div className="form-group">
                <label htmlFor="">Phone Number: </label>
                <input 
                    type="phone"
                    name='phone' 
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error form-control' : 'form-control'}
                />
                {errors.phone && <span className='text-danger'>{errors.phone}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="">Password: </label>
                <input 
                    type="password"
                    name='password' 
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? 'error form-control' : 'form-control'}
                />
                {errors.password && <span className='text-danger'>{errors.password}</span>}
            </div>

            <button className="btn btn-danger m-3">Add Contact</button>
        </form>
        
    </div>
  )


}

export default ValidatedForm

// Complete Registration Form

// First name, last name, email, password, confirm password
// Real-time validation
// Error messages
// Loading state
// Form reset after submission