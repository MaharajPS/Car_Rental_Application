export default function Cancel() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white p-8 rounded shadow-lg text-center">
        <h2 className="text-2xl font-bold text-red-600">Payment Failed ❌</h2>
        <a href="/cars" className="text-blue-600 mt-4 inline-block">
          Try Again
        </a>
      </div>
    </div>
  );
}
