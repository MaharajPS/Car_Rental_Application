export default function SearchBar({ setSearch }) {
  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <input
        type="text"
        placeholder="Search by brand or model..."
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border p-3 rounded focus:outline-none focus:ring"
      />
    </div>
  );
}
