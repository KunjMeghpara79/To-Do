import { IoClose } from "react-icons/io5";
export default function home({ isActive, Toggle }) {
    return (
        <>
            <div className="h-30 w-20 bg-gradient-to-r from-slate-800 via-blue-950 to-slate-900 border border-blue-500/30 hover:border-blue-400/60 h-110 w-90 rounded-xl">
                <button
                    onClick={Toggle}
                    className=" inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 border border-cyan-300/40 hover:from-cyan-400 hover:to-indigo-500 hover:border-cyan-200/70 text-white shadow-lg shadow-blue-500/25 transition-all duration-200 rounded-xl h-10 w-10 mt-3 ml-77 cursor-pointer"
                >
                    <IoClose size={24}/>
                </button>
            </div>
        </>
    )
}