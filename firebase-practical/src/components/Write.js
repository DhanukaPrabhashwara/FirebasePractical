import React, { useState } from 'react';
import app from '../firebaseConfig';
import { getDatabase, push, ref, set } from "firebase/database";
import { useNavigate } from 'react-router-dom';

function Write() {

    const navigate = useNavigate();

    let [inputValue1, setInputValue1] = useState('');
    let [inputValue2, setInputValue2] = useState('');

    const saveData = async () => {
        const db = getDatabase(app);
        const newDocRef = push(ref(db, 'vehicles/cars'));
        set(newDocRef, {
            carName: inputValue1,
            carModel: inputValue2
        })
            .then(() => {
                alert('Data saved successfully!');
            })
            .catch((error) => {
                alert('Failed to save data: ', error.message);
            })
    }
    return (
        <div>
            <h1>Write/Home</h1>
            <input type='text' value={inputValue1} onChange={(e) => setInputValue1(e.target.value)} />
            <input type='text' value={inputValue2} onChange={(e) => setInputValue2(e.target.value)} />
            <br />
            <button onClick={saveData}>Save Data</button>
            <br />
            <br />
            <br />
            <button className='button1' onClick={() => { navigate('/UpdateRead') }}>Go to Update and Read</button>
            <br />
            <button className='button1' onClick={() => { navigate('/Read') }}>Go to Read</button>
        </div>
    )
}

export default Write
