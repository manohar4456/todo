export default function TopNavbar() {
  return (
    <div className="fixed top-0 left-0 w-full h-14 bg-gray-800 text-white flex justify-between items-center px-5 z-50">
      <h2 className="text-lg font-bold">My App</h2>
      <div>
        <button className="ml-2 px-3 py-1 bg-blue-500 rounded">Login</button>
        <button className="ml-2 px-3 py-1 bg-green-500 rounded">Signup</button>
      </div>
    </div>
  );
}
