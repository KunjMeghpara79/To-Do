import { IoClose } from "react-icons/io5";
import { useState } from "react";
export default function home({ Toggle }) {
    const [selected, setSelected] = useState();
    return (
        <>
            <div className="h-30 w-20 bg-gradient-to-r from-slate-800 via-blue-950 to-slate-900 border border-blue-500/30 hover:border-blue-400/60 h-110 w-90 rounded-xl">
                <button
                    onClick={Toggle}
                    className=" inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 border border-cyan-300/40 hover:from-cyan-400 hover:to-indigo-500 hover:border-cyan-200/70 text-white shadow-lg shadow-blue-500/25 transition-all duration-200 rounded-xl h-10 w-10 mt-3 ml-77 cursor-pointer"
                >
                    <IoClose size={24} />
                </button>
                <form>
                    <input
                        type="text"
                        placeholder="Enter the task"
                        className="bg-white-0 ml-6 mt-7 pl-2 h-8 border w-77 border-blue-500 focus:outline-none focus:ring-0 text-amber-50 rounded-md placeholder:text-amber-50"
                    />
                    <select
                        value={selected}
                        onChange={(e) => setSelected(e.target.value)}
                        className="bg-white-0 text-white border border-blue-500 h-8 w-77 ml-6 mt-5 hover:border-blue-400/60 focus:outline-none rounded-md focus:border-cyan-400 px-4 cursor-pointer"
                    >
                        <option value="" className="bg-slate-900 text-white">
                            Select priority...
                        </option>
                        <option value="low" className="bg-slate-900 text-white">Low</option>
                        <option value="medium" className="bg-slate-900 text-white">Medium</option>
                        <option value="high" className="bg-slate-900 text-white">High</option>
                    </select>
                </form>
            </div>
        </>
    )
}