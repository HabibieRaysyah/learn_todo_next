'use client';
import Link from "next/link";
import { useState } from "react";

export default function SignUp() {
    const [formInput, setFormInput] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    function checkConfirmPassword(e) {
        let confirmPassword = e.target.value;
        if (confirmPassword != formInput.password) {
            setError({...error, confirmPassword: "Confirm password tidak cocok dengan password yang diberikan"});
        } else {
            setError({...error, confirmPassword: ""});
            setFormInput({...formInput, confirmPassword: confirmPassword});
        }
    }

    async function submitForm(e) {
        let errorWrap = {
            fullName: "",
            email: "",
            password: "",
            confirmPassword: ""
        }
        if (formInput.fullName == "") {
            errorWrap.fullName = "Nama lengkap tidak boleh kosong";
        }
        if (formInput.email == "") {
            errorWrap.email = "Email tidak boleh kosong";
        }
        if (formInput.password == "") {
            errorWrap.password = "Password tidak boleh kosong";
        }
        if (formInput.confirmPassword == "") {
            errorWrap.confirmPassword = "Konfirm password tidak boleh kosong";
        }
        // setError dipanggil 1 kali, ambil dari variable errorWrap nilainya. err validasi ditampung sementara di variable sebelum ke state
        setError(errorWrap);

        // jika belum valid hentikan proses
        if (Object.values(errorWrap).some(v => v !== "")) return;

        // kirim data ke API
        const req = await fetch("/api/register", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                fullName: formInput.fullName,
                email: formInput.email,
                password: formInput.password
            })
        });

        const res = await req.json();
        
        if (req.status === 201) {
            alert("Registrasi Berhasil!");
            window.location.href = "/login"; // redirect
        } else {
            alert(res.message);
        }
    }
    return (
        <section className="bg-gray-50 dark:bg-gray-900">
            <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                            Create an account
                        </h1>
                        <form className="space-y-4 md:space-y-6" action="#">
                            <div>
                                <label htmlFor="fullName" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Name</label>
                                <input type="text" name="fullName" id="fullName" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name" required="" 
                                onChange={(e) => setFormInput({...formInput, fullName: e.target.value})} />
                                {
                                    error.fullName != "" ? (<p className="text-red-600">{error.fullName}</p>) : ''
                                }
                            </div>
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                                <input type="email" name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" required="" onChange={(e) => setFormInput({...formInput, email: e.target.value})} />
                                {
                                    error.email != "" ? (<p className="text-red-600">{error.email}</p>) : ''
                                }
                            </div>
                            <div>
                                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                                <input type="password" name="password" id="password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="" onChange={(e) => setFormInput({...formInput, password: e.target.value})} />
                                {
                                    error.password != "" ? (<p className="text-red-600">{error.password}</p>) : ''
                                }
                            </div>
                            <div>
                                <label htmlFor="confirm-password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm password</label>
                                <input type="confirm-password" name="confirm-password" id="confirm-password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required="" onChange={(e) => checkConfirmPassword(e)} />
                                {
                                    error.confirmPassword != "" ? (<p className="text-red-600">{error.confirmPassword}</p>) : ''
                                }
                            </div>
                            <div className="flex items-start">
                                <div className="flex items-center h-5">
                                    <input id="terms" aria-describedby="terms" type="checkbox" className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800" required="" />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label htmlFor="terms" className="font-light text-gray-500 dark:text-gray-300">I accept the <a className="font-medium text-primary-600 hover:underline dark:text-primary-500" href="#">Terms and Conditions</a></label>
                                </div>
                            </div>
                            <button type="button" onClick={(e) => submitForm(e)} className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-primary-800">Create an account</button>
                            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                Already have an account? <Link href="/login" className="font-medium text-primary-600 hover:underline dark:text-primary-500">Login here</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}