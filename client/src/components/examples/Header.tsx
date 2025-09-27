import Header from '../Header';

export default function HeaderExample() {
  const handleMenuClick = () => console.log('Menu clicked');
  const handleSearchClick = () => console.log('Search clicked');
  const handleFilterClick = () => console.log('Filter clicked');

  return (
    <Header 
      onMenuClick={handleMenuClick}
      onSearchClick={handleSearchClick}
      onFilterClick={handleFilterClick}
    />
  );
}