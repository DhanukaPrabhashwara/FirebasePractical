import React, { useState } from 'react';
import app from '../firebaseConfig';
import { getDatabase, ref, get } from "firebase/database";
import { useNavigate } from 'react-router-dom';

function Read() {

    const navigate = useNavigate();

    let [carArray, setCarArray] = useState([]);

    const fetchData = async () => {
        const db = getDatabase(app);
        const dbRef = ref(db, 'vehicles/cars');
        const snapshot = await get(dbRef);
        if (snapshot.exists()) {
            setCarArray(Object.values(snapshot.val()));
        } else {
            alert("error");
        }
    }

    return (
        <div>
            <h1>Read</h1>
            <button onClick={fetchData}>Display Data</button>
            <ul>
                {carArray.map((item, index) => (
                    <li key={index}>{item.carName} - {item.carModel}</li>
                ))
                }
            </ul>
            <button className='button1' onClick={() => { navigate('/') }}>Go to Home</button>
            <br />
            <button className='button1' onClick={() => { navigate('/UpdateRead') }}>Go to Update and Read</button>
        </div>
    )
}

export default Read
