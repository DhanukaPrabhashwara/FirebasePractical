import React, { useState, useEffect } from 'react';
import app from '../firebaseConfig';
import { getDatabase, ref, get, set } from "firebase/database";
import { useNavigate, useParams } from 'react-router-dom';

function UpdateWrite() {

    const navigate = useNavigate();
    const { firebaseId } = useParams();

    let [inputValue1, setInputValue1] = useState('');
    let [inputValue2, setInputValue2] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            const db = getDatabase(app);
            const dbRef = ref(db, 'vehicles/cars/' + firebaseId);
            const snapshot = await get(dbRef);
            if (snapshot.exists()) {
                const targetObject = snapshot.val();
                setInputValue1(targetObject.carName);
                setInputValue2(targetObject.carModel);
            } else {
                alert("error");
            }
        }
        fetchData();
    }, [firebaseId])

    const overwriteData = async () => {
        const db = getDatabase(app);
        const newDocRef = ref(db, 'vehicles/cars/'+firebaseId);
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
            <h1>Update</h1>
            <input type='text' value={inputValue1} onChange={(e) => setInputValue1(e.target.value)} />
            <input type='text' value={inputValue2} onChange={(e) => setInputValue2(e.target.value)} />
            <br />
            <button onClick={overwriteData}>Update</button>
            <br />
            <br />
            <br />
            <button className='button1' onClick={() => { navigate('/UpdateRead') }}>Go to Update and Read</button>
            <br />
            <button className='button1' onClick={() => { navigate('/Read') }}>Go to Read</button>
        </div>
    )
}

export default UpdateWrite
