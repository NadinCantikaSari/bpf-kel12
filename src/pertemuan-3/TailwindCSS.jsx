import HitungGajiForm from "./HitungGajiFrom"

export default function TailwindCSS() {
    return (
        <div className="bg-pink-50 min-h-screen p-4"> 
            <h1 className="border m-4 p-2 text-pink-600 font-bold text-xl rounded-lg bg-pink-100">
                🌸 Belajar Tailwind CSS4
            </h1>

            <button className="bg-pink-500 hover:bg-pink-600 text-white 
                                px-4 py-2 mx-4 rounded-lg
                                shadow-lg transition">
                Click Me
            </button>

            <Spacing/>
            <Typography/>
            <BorderRadius/>
            <BackgroundColors/>
            <FlexboxGrid/>
            <ShadowEffects/>
            <HitungGajiForm/>
        </div>
    )
}

function Spacing(){
    return (
        <div className="bg-pink-100 shadow-lg p-6 m-4 rounded-xl border border-pink-200">
            <h2 className="text-lg font-semibold text-pink-700">Card Title</h2>
            <p className="mt-2 text-pink-600">
                Ini adalah contoh penggunaan padding dan margin di Tailwind.
            </p>
        </div>
    )
}

function Typography(){
    return (
        <div className="m-4">
            <h1 className="text-3xl font-bold text-pink-600">Tailwind Typography</h1>
            <p className="text-pink-500 text-lg mt-2">
                Belajar Tailwind sangat menyenangkan dan cepat!
            </p>
        </div>
    )
}

function BorderRadius(){
    return (
        <button className="border-2 border-pink-500 text-pink-500 px-4 py-2 rounded-full hover:bg-pink-100 transition m-4">
            💕 Klik Saya
        </button>
    )
}

function BackgroundColors(){
    return(
        <div className="bg-pink-400 text-white p-6 rounded-xl shadow-lg m-4">
            <h3 className="text-xl font-bold">Tailwind Colors</h3>
            <p className="mt-2">Belajar Tailwind itu seru dan fleksibel!</p>
        </div>
    )
}

function FlexboxGrid(){
    return (
        <nav className="flex justify-between bg-pink-500 p-4 text-white rounded-lg m-4 shadow-md">
            <h1 className="text-lg font-bold">MyWebsite</h1>
            <ul className="flex space-x-4">
                <li><a href="#" className="hover:text-pink-200">Home</a></li>
                <li><a href="#" className="hover:text-pink-200">About</a></li>
                <li><a href="#" className="hover:text-pink-200">Contact</a></li>
            </ul>
        </nav>
    )
}

function ShadowEffects(){
    return (
        <div className="bg-pink-100 shadow-lg p-6 rounded-xl hover:shadow-2xl transition m-4 border border-pink-200">
            <h3 className="text-xl font-semibold text-pink-700">Hover me!</h3>
            <p className="text-pink-600 mt-2">Lihat efek bayangan saat hover.</p>
        </div>
    )
}