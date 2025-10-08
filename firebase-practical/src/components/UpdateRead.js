import React, { useState } from 'react';
import app from '../firebaseConfig';
import { getDatabase, ref, get } from "firebase/database";

function UpdateRead() {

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

    return (
        <div>
            <button onClick={fetchData}>Display Data</button>
            <ul>
                {carArray.map((item, index) => (
                    <li key={index}>{item.carName} - {item.carModel} : {item.carId}</li>
                ))
                }
            </ul>
        </div>
    )
}

export default UpdateRead
