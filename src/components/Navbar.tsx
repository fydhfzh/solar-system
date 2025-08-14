import Link from "next/link";

export default function Navbar() {

    return (
  <div className="mx-auto h-14 flex max-w-full items-center justify-between px-4 bg-indigo-300">
    <div className="flex items-center gap-x-6">
        <Link href={'/'}>
            <div className="text-white">
                Roket Ria
            </div>
        </Link>
    </div>
    <div className="flex items-center gap-x-6">
        <Link href={'/planets'}>
            <div className="text-white">
                Planets
            </div>
        </Link>
        <Link href={'/quiz'}>
            <div className="text-white">
                Quiz
            </div>
        </Link>
        <div className="text-white">Volume</div>
    </div>
  </div>
  )
}