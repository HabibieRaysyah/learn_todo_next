'use client';
import { useState } from "react";

export default function Login() {
    const [login, setLogin] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState({
        email: '',
        password: ''
    })
    async function submitForm(e) {
        let errorWrap = {
            email: '',
            password: ''
        }
        if (login.email == "") {
            errorWrap.email = 'Email tidak boleh kosong!';
        }
        if (login.password == "") {
            errorWrap.password = 'Password tidak boleh kosong!';
        }
        setError(errorWrap);

        if (Object.values(errorWrap).some(v => v !== "")) return;
        const req = await fetch("/api/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include", //menyertakan cookie
            body: JSON.stringify({
                email: login.email,
                password: login.password
            })
        });

        const res = await req.json();
        
        if (req.status === 201) {
            window.location.href = "/todos"; 
        } else {
            alert(res.message);
        }
    }
    return (
        <form className="max-w-sm mx-auto my-5">
            <div className="mb-5">
                <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-heading">Your email</label>
                <input type="email" id="email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@flowbite.com" required onChange={(e) => setLogin({...login, email: e.target.value})} />
                {
                    error.email != "" ? (<p className="text-red-600">{error.email}</p>) : ''
                }
            </div>
            <div className="mb-5">
                <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-heading">Your password</label>
                <input type="password" id="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required onChange={(e) => setLogin({...login, password: e.target.value})} />
                {
                    error.password != "" ? (<p className="text-red-600">{error.password}</p>) : ''
                }
            </div>
            <label htmlFor="remember" className="flex items-start mb-5">
                <input id="remember" type="checkbox" value="" className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
                <p className="ms-2 text-sm font-medium text-heading select-none">I agree with the <a href="#" className="text-fg-brand hover:underline">terms and conditions</a>.</p>
            </label>
            <button type="button" className="text-white bg-blue-600 box-border border border-transparent hover:bg-blue-600 focus:ring-4 focus:ring-blue-600 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" onClick={(e) => submitForm(e)}>Submit</button>
        </form>

    );
}