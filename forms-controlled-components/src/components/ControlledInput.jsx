import React, { useState } from 'react'

const ControlledInput = () => {
    // const [inputValue, setInputValue] = useState('');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: ''
    })

    // const handleInput = (e) => {
    //     setInputValue(e.target.value);
    // }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({...prevData, [name]: value}))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);

        setFormData({
            firstName: '', 
            lastName: '', 
            email: ''
        })
    }

    return (
        <div className='container d-flex flex-column justify-content-center'>
            {/* Controlled Input */}
            {/* <input 
                type="text"
                value={inputValue}
                onChange={handleInput}
                placeholder='Type Something...'
             />
            <p>You typed: {inputValue}</p> */}

            {/* Uncontrolled Input */}
            {/* <input 
                type="text"
                value="Initial Value"
                placeholder='Type Something...'
             /> */}

             <form action="" onSubmit={handleSubmit} className='row mt-5 mx-auto text-light bg-dark p-4 rounded'>
                <div className='form-group'>
                    <input 
                        type="text"
                        value={formData.firstName}
                        onChange={handleChange}
                        name='firstName'
                        placeholder='Enter first name...'
                        className='form-control m-1'
                    />
                </div>
                <div className='form-group'>
                    <input 
                        type="text"
                        value={formData.lastName}
                        name='lastName'
                        onChange={handleChange}
                        placeholder='Enter last name...'
                        className='form-control m-1'
                    />
                </div>
                <div className='form-group'>
                    <input 
                        type="text"
                        value={formData.email}
                        name='email'
                        onChange={handleChange}
                        placeholder='Enter email...'
                        className='form-control m-1'
                    />
                </div>

                <div className="col">
                    <input type="submit" value='Submit Data' className='btn btn-primary' />
                </div>
             </form>

             <div className='d-flex flex-column text-center text-light bg-dark rounded mt-2 p-4'>
                <p>First Name: {formData.firstName}</p>
                <p>Last Name: {formData.lastName}</p>
                <p>Email: {formData.email}</p>
             </div>

        </div>
    )


}

export default ControlledInput