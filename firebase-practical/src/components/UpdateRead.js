import React, { useState } from 'react';
import app from '../firebaseConfig';
import { getDatabase, ref, get, remove } from "firebase/database";
import { useNavigate } from 'react-router-dom';

function UpdateRead() {
    const navigate = useNavigate();

    let [carArray, setCarArray] = useState([]);

    const fetchData = async () => {
        const db = getDatabase(app);
        const dbRef = ref(db, 'vehicles/cars');
        const snapshot = await get(dbRef);
        if (snapshot.exists()) {
            const myData = snapshot.val();
            const tempArray = Object.keys(myData).map(myFireId => {
                return {
                    ...myData[myFireId],
                    carId: myFireId
                }
            }
            )
            setCarArray(tempArray);
        } else {
            alert("error");
        }
    }

    const deleteCar = async (carIdParam) => {
        const db = getDatabase(app);
        const dbRef = ref(db, 'vehicles/cars/' + carIdParam);
        await remove(dbRef);
        window.location.reload();
    }

    return (
        <div>
            <h1>Update and Read</h1>
            <button onClick={fetchData}>Display Data</button>
            <ul>
                {carArray.map((item, index) => (
                    <li 
                    key={index}>{item.carName} - {item.carModel} : {item.carId}
                    <button className='button1' onClick={ () => navigate(`/UpdateWrite/${item.carId}`)}>Update</button>
                    <button className='button1' onClick={ () => deleteCar(item.carId)}>Delete</button>
                    </li>
                ))
                }
            </ul>
            <button className='button1' onClick={() => { navigate('/') }}>Go to Home</button>
            <br />
            <button className='button1' onClick={() => { navigate('/Read') }}>Go to Read</button>
        </div>
    )
}

export default UpdateRead
