import { useState } from "react"

const Login = () => {
    const [SignUp, setSignUpIn] = useState(false)

    const toggleHandleSignUp = () => {
        setSignUpIn(!SignUp)
    }

    return (
        <section className="relative h-screen min-w-max px-3">
            <img src="https://assets.nflxext.com/ffe/siteui/vlv3/bebd95d0-65f9-41a9-9d12-4794db63653e/web/IN-en-20250922-TRIFECTA-perspective_5e75cfb4-3797-4f17-866b-181ff91a51dd_large.jpg"
                alt="Netflix Background"
                className="absolute inset-0 w-full h-full object-cover object-center " />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-neutral-950"></div>

            <form className="relative  bg-black/85 text-center  text-white top-1/2 left-1/2 max-w-96 p-6 -translate-x-1/2 -translate-y-1/2">
                <h2 className="text-amber-50 text-2xl mb-4">{SignUp ? "Sign Up" : "Sign In"} </h2>
                <input id="loginId" type="text" placeholder="Your Login Id" className="p-2  block w-full mb-3 border-1 outline-0 outline-amber-50 focus:outline-1 bg-gray-700" />
                {SignUp && <input id="Name" type="text" placeholder="Enter Your Name" className="p-2  block w-full mb-3 border-1 outline-0 outline-amber-50 focus:outline-1 bg-gray-700" />}
                <input id="password" type="password" placeholder="Your Password" className="p-2  block w-full border-1 outline-0 outline-amber-50  focus:outline-1 bg-gray-700" />
                <button type="submit" className="p-3 rounded-2xl hover:bg-red-700 block w-full mt-4 bg-red-600 text-white cursor-pointer">
                    {SignUp ? "Sign Up" : "Sign In"}
                </button>
                <h3 className="text-left mt-3 pl-1">New to Netflix? <span onClick={toggleHandleSignUp} className="hover:underline cursor-pointer">{SignUp ? "Already a user Sign In" : "Sign Up"}</span></h3>
            </form>

        </section>
    )
}

export default Login