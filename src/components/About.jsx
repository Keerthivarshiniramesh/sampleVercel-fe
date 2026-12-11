function About ({print}) 
{
    // sm,md,lg,xl,2xl
    return(
        <div className="sm:   flex gap-7 justify-center items-center  bg-[#FED701] m-[26px] 
         p-6  border-4 border-orange-500 rounded-xl hover:bg-blue-400 hover:border-lime-600 duration-500 transition-all">
            <p className="text-center text-red-600 font-semibold text-[30px] shadow-inner
             shadow-fuchsia-950">This si the about section</p>

            <p className="grid grid-cols-3 w-60 h-16 uppercase ">Another item is used in display</p>
            <button onClick={()=>print("Suriya")}>Add User name </button>
        </div>
    )
}

export default About