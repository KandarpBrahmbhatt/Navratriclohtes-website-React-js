import React, { useState } from 'react';
import "../Card/Checkout.css";
import { Link } from 'react-router-dom';
const steps = [
    { type: 'text', placeholder: 'Enter your full name', name: 'fullName' },
    { type: 'textarea', placeholder: 'Enter your address', name: 'address' },
    { type: 'text', placeholder: 'Enter your city', name: 'city' },
    { type: 'text', placeholder: 'Enter your state', name: 'state' },
    { type: 'text', placeholder: 'Enter your pincode', name: 'pincode' },
    { type: 'text', placeholder: 'Enter your country', name: 'country' },
    { type: 'tel', placeholder: 'Enter your mobile number', name: 'mobile' },
    { type: 'email', placeholder: 'Enter your email address', name: 'email' },
    { type: 'textarea', placeholder: 'Write any special instructions', name: 'instructions' },
    { type: 'static', message: 'You are about to place your order.' },
    { type: 'static', message: 'Thank you! Your order has been placed.' }
];

const initialForm = {
    fullName: '', address: '', city: '', state: '', pincode: '',
    country: '', mobile: '', email: '', instructions: ''
};

const Checkout = ({ onRestart }) => {
    const [step, setStep] = useState(0);
    const [form, setForm] = useState(initialForm);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleNext = () => setStep(step + 1);

    const handleRestart = () => {
        setForm(initialForm);
        setStep(0);
        if (onRestart) onRestart();
    };

    const current = steps[step];

    return (
        <div className="checkout-step">
            {step < 9 && (
                <>
                    {current.type === 'textarea' ? (
                        <textarea
                            name={current.name}
                            placeholder={current.placeholder}
                            value={form[current.name]}
                            onChange={handleChange}
                            required
                        />
                    ) : (
                        <input
                            type={current.type}
                            name={current.name}
                            placeholder={current.placeholder}
                            value={form[current.name]}
                            onChange={handleChange}
                            required
                        />
                    )}
                    <button onClick={handleNext} disabled={!form[current.name]}>Next</button>
                </>
            )}
            {step === 9 && (
                <>
                    <div>{current.message}</div>
                    <button onClick={handleNext}>Place Order</button>
                </>
            )}
            {step === 10 && (
                <>
                    <div>{current.message}</div>
                    <Link to="/"><button onClick={handleRestart}>Restart/Home</button></Link>
                </>
            )}
        </div>
    );
};

export default Checkout;