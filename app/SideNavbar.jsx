import Link from 'next/link';

export default function SideNavbar() {
  return (
    <>
      <div className="hidden md:block fixed top-14 left-0 w-52 h-full bg-gray-900 text-white p-5">
        
        <ul className="space-y-3">
          <li><button aria-label="Dashboard" className="text-2xl">🏠</button>Dashboard</li>
          <li><button aria-label="Profile" className="text-2xl">👤</button>Profile</li>
          <li><button aria-label="Settings" className="text-2xl">⚙️</button>Settings</li>
        </ul>
        <Link href="/" className='flex justify-between items-center mt-10'>
          <button className="mb-4 text-white hover:text-gray-300">← Back</button>
        </Link>
      </div>
      <div className="md:hidden fixed bottom-0 left-0 w-full h-14 bg-gray-900 text-white flex justify-around items-center z-50">
        
       <div className='flex gap-4'>
         <button aria-label="Dashboard" className="text-2xl">🏠</button>
        <button aria-label="Profile" className="text-2xl">👤</button>
        <button aria-label="Settings" className="text-2xl">⚙️</button>
        </div>
        <Link href="/">
          <button aria-label="Back" className="text-2xl hover:text-gray-300">←</button>
        </Link>
      </div>
    </>
)}