import React, { useState } from 'react';

export default function AddItem(props) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const numPrice = 
        parseFloat(price);
        
        if (name.trim() !== '' && !isNaN(numPrice) && numPrice >= 0) {
            const itemData = { name, price : numPrice};
            const jsonString = JSON.stringify(itemData);
            
            console.log("Adding item as JSON:", jsonString);
            
            props.addItem(name, numPrice);
            setName('');
            setPrice('');
        }
    };
    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="col-4 mt-2 container w-22 bg-light p-3 rounded">
                    <label htmlFor="InputName" className="form-label">Name</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        id="InputName" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                    />
                </div>
                <div className="col-4 mt-2 container w-22 bg-light p-3 rounded">
                    <label htmlFor="InputPrice" className="form-label">Price</label>
                    <input 
                        type="number" 
                        className="form-control" 
                        id="InputPrice" 
                        value={price} 
                        onChange={(e) => setPrice(e.target.value)} 
                    />
                </div>
                <div className="col-4 mt-2 container w-22 bg-light p-3 rounded">
                    <button type="submit" className="btn btn-primary">Add</button>
                </div>
            </form>
        </div>
    );
}