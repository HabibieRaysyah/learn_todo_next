'use client';

import { headers } from "next/headers";
import { useState } from "react";

export default function Todo() {
  const [formTodo, setFormTodo] = useState({
    title : "",
    description: ""
  });

  const [errorValidation, setErrorValidation] = useState({
    title: "",
  })

  async function submitForm(){
    if (formTodo.title=="") {// jika title kosong ,set error ke state
      setErrorValidation({title: "Judul Pekerjaan tidak boleh kosong"});
    }else{
      setErrorValidation({title: ""})// Jika ada title , kosongkan teks error
      const req = await ("/api/todos", {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(formTodo), // panggil api , kirim data dari state
      });
      const res = await req.json();

      if(req.status == 401) {// jika 401, suruh login lagi
        alert("Silah login kembali !");
        window.location.href = "/login";
      }else if(req.status == 200) {
        alert("Data pekerjaan baru berhasil ditambahkan!");
      }else { // jika error lainnya
        alert(res.message);
      }
    }
  }
  
  return (
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-4">
      {/* Section Kiri */}
      <div class="lg:col-span-3 p-5 bg-gray-100 min-h-screen">
        <h3 class="font-bold text-2xl mb-6">Daftar Pekerjaan</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
            <div class="p-4 border-b border-gray-100 bg-blue-50">
              <h3 class="text-sm font-bold text-gray-800 uppercase tracking-wider">
                TODO
              </h3>
            </div>
            <ul class="p-4 space-y-3">
              <li class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-600 shadow-sm hover:bg-white transition">
                Pekerjaan yang harus dilakukan 1
              </li>
              <li class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-600 shadow-sm hover:bg-white transition">
                Pekerjaan yang harus dilakukan 2
              </li>
            </ul>
          </div>

          <div class="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
            <div class="p-4 border-b border-gray-100 bg-yellow-50">
              <h3 class="text-sm font-bold text-gray-800 uppercase tracking-wider">
                DOING
              </h3>
            </div>
            <ul class="p-4 space-y-3">
              <li class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-600 shadow-sm hover:bg-white transition">
                Pekerjaan yang sedang dilakukan
              </li>
            </ul>
          </div>

          <div class="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
            <div class="p-4 border-b border-gray-100 bg-green-50">
              <h3 class="text-sm font-bold text-gray-800 uppercase tracking-wider">
                DONE
              </h3>
            </div>
            <ul class="p-4 space-y-3">
              <li class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-400 line-through shadow-sm">
                Sudah Selesai 1
              </li>
              <li class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-400 line-through shadow-sm">
                Sudah Selesai 2
              </li>
              <li class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-400 line-through shadow-sm">
                Sudah Selesai 3
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section Kanan */}
      <div class="lg:col-span-1 p-5 bg-white">
        <h3 class="font-bold text-2xl">Tambah Pekerjaan</h3>

        <div class="mx-auto">
          <div class="mb-6">
            <p class="text-sm text-gray-500">
              Silakan isi detail pekerjaan yang akan dilakukan.
            </p>
          </div>

          <form class="space-y-5">
            <div>
              <label
                for="title"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Judul Pekerjaan
              </label>
              <input
                type="text"
                id="title"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400"
                onChange={(e) => setFormTodo({...formTodo, title: e.target.value})}
              />
              {
                errorValidation.title && (
                  <small className="text-red-600">{errorValidation.title}</small>
                )
              }
            </div>

            <div>
              <label
                for="description"
                class="block text-sm font-semibold text-gray-700 mb-1"
              >
                Deskripsi
              </label>
              <textarea
                id="description"
                rows="4"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 resize-none"
                value={formTodo.description}
                onChange={(e) => setFormTodo({...formTodo, description: e.target.value})}
              ></textarea>
            </div>

            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                class="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={submitForm}
                class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md shadow-blue-200 transition"
              >
                Simpan Tugas
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
