export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search breeds..."
      value={value}
      onChange={e => onChange(e.target.value)}
      className="border rounded px-3 py-2 w-full mb-4"
    />
  );
}