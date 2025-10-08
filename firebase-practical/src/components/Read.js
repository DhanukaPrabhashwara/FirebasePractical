import React, { useState } from 'react';
import app from '../firebaseConfig';
import { getDatabase, ref, get } from "firebase/database";

function Read() {

    let [vehicleArray, setVehicleArray] = useState([]);

    const fetchData = async () => {
        const db = getDatabase(app);
        const dbRef = ref(db, 'vehicles/cars');
        const snapshot = await get(dbRef);
        if (snapshot.exists()) {
            setVehicleArray(Object.values(snapshot.val()));
        } else {
            alert("error");
        }
    }

    return (
        <div>
            <button onClick={fetchData}>Display Data</button>
            <ul>
                {vehicleArray.map((item, index) => (
                    <li key={index}>{item.carName} - {item.carModel}</li>
                ))
                }
            </ul>
        </div>
    )
}

export default Read
