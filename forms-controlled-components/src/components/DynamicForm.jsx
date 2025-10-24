import React, { useState } from 'react'

const DynamicForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        skills: [{
            skillName: '',
            level: 'beginner'
        }]
    })

    const addSkill = () => {
        setFormData(prevData => ({
            ...prevData,
            skills: [...prevData.skills, {skillName: '', level: 'beginner'}]
        }))
    }

    const removeSkill = (index) => {
        setFormData(prevData => ({
            ...prevData,
            skills: prevData.skills.filter((_, i) => i !== index)
        }));
    }

    const updateSkill = (index, field, value) => {
        setFormData(prevData => ({
            ...prevData,
            skills: prevData.skills.map((skill, i) =>
            i === index ? { ...skill, [field]: value } : skill )
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return (
        <div className='container d-flex flex-column justify-content-center'>
            <form action="" onSubmit={handleSubmit}className='row mt-5 mx-auto text-light bg-dark p-4 rounded'>
                <div className="form-group">
                    <label htmlFor="">Name: </label>
                    <input
                        type="text"
                        name='name'
                        value={formData.name}
                        onChange={(e) => setFormData(prevData => ({ ...prevData, name: e.target.value }))}
                        className='form-control'
                    />
                </div>

                {formData.skills.map((skill, index) => (
                    <div key={index} className='form-group'>
                        <label htmlFor="">Skill Name: </label>
                        <input
                            type="text"
                            value={skill.skillName}
                            onChange={(e) => updateSkill(index, 'skillName', e.target.value)}
                            className='form-control'
                        />
                        <label htmlFor="">Skill Level:</label>
                        <select
                            value={skill.level}
                            onChange={(e) => updateSkill(index, 'level', e.target.value)}
                            className='form-control'
                        >
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                        {/* <button 
                            type='button' 
                            onClick={() => removeSkill(index)}
                            className='btn btn-danger btn-outline-dark'>
                            Remove
                        </button> */}
                    </div>
                ))}

                <button 
                    onClick={addSkill}
                    className='btn btn-primary'
                >
                    Add Skill
                </button>

            </form>

            <div>
                <h3>Name: {formData.name}</h3>
                <div>
                    <ul>
                        {formData.skills.map((skill, i) => (
                            <div key={i}>
                                <li >SkillName: {skill.skillName}</li>
                                <li >Level: {skill.level}</li>
                                <a href="" onClick={() => removeSkill(i)}>Remove</a>
                            </div>
                            
                        ))}
                    </ul>
                </div>
            </div>

        </div>
    )


}

export default DynamicForm