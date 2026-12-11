'use client'
import Image from "next/image";
import { FaPlus } from "react-icons/fa";
import { useState } from "react";
import Add from "./add-todo.jsx"

export default function Home() {
  const [clicked, setClicked] = new useState(false);
  return (
    <>
      <div className="flex items-center justify-center gap-2 mt-8">
        <input
          type="text"
          placeholder="Search todos...."
          className="bg-gradient-to-r from-slate-800 via-blue-950 to-slate-900 border border-blue-500/30 hover:border-blue-400/60 h-10 mt-6 mr-10 w-175 rounded-xl pl-10 pr-4 text-white placeholder:text-white focus:outline-none"
        />
        <button onClick={() => setClicked(!clicked)} className="inline-flex items-center justify-center gap-2 cursor-pointer text-white h-10 w-30 mt-6 rounded-xl bg-gradient-to-r from-slate-800 via-blue-950 to-slate-900 border border-blue-500/30 hover:border-blue-400/60">
          <FaPlus />
          <span>Add Todo</span>
        </button>
        {clicked && (
        <div
          onClick={() => setClicked(false)}
          className="fixed inset-0 z-50 flex items-center justify-center  bg-black/50 backdrop-blur-md"
        >
          {/* Stops clicks inside <Add /> from closing the modal */}
          <div onClick={(e) => e.stopPropagation()}>
            
            <Add 
            isActive={clicked} Toggle={() => setClicked(!clicked)} onClose={() => setClicked(false)} />
          </div>
        </div>
      )}
      </div>

    </>
  );
}
