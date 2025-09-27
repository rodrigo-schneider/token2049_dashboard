import SearchBar from '../SearchBar';

export default function SearchBarExample() {
  const handleSearch = (query: string) => {
    console.log(`Search query: ${query}`);
  };

  return (
    <div className="max-w-md p-6">
      <SearchBar onSearch={handleSearch} />
    </div>
  );
}