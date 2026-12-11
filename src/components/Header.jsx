import logo from '../assets/Screenshot 2026-09-18 210936.png'

function NavBar({num , string}) {
    return(
        <header style={{backgroundColor:"red", width:"700px"}}>
            <h1>LOGO</h1>
            <p className=''>Home</p>
            <p>About</p>
            <img src={logo} alt='Logo Set' id="images"/>

            <h1 className='text-2xl font-bold text-lime-500 '>Number :{num}</h1>
            <p>String value :- {string}</p>
        </header>
    )
}

export default NavBar