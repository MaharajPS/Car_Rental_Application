export default function Footer() {
  return (
    <div className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-3 gap-6">
        <div>
          <h3 className="font-bold text-lg">CarRent</h3>
          <p className="text-gray-400 text-sm">
            Your trusted car rental platform.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Links</h3>
          <p className="text-gray-400 text-sm">Home</p>
          <p className="text-gray-400 text-sm">Cars</p>
          <p className="text-gray-400 text-sm">Contact</p>
        </div>

        <div>
          <h3 className="font-bold">Contact</h3>
          <p className="text-gray-400 text-sm">support@carrent.com</p>
        </div>
      </div>

      <p className="text-center text-gray-500 text-sm pb-4">
        © 2025 CarRent. All rights reserved.
      </p>
    </div>
  );
}
