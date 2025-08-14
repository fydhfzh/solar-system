import Navbar from "@/components/Navbar";
import Matahari from "@/assets/matahari_bulat.svg";

export default function Page() {
  return (
    <div>
        <Navbar />
        <div className="mx-auto flex max-w-screen max-h-screen">
            <div className="mx-auto flex-1 max-w-full max-h-full items-center bg-indigo-800 p-10">
                <img className="h-auto max-w-lg" src={Matahari}/>
            </div>
            <div className="mx-auto max-w-full flex-10 max-h-full items-center bg-indigo-950 p-10">
                <div className="mx-auto max-w-sm max-h-lg items-center bg-white">
                    <div className="text-black">Gambar Planet</div>
                </div>
            </div>
        </div>
    </div>
  ) 
}