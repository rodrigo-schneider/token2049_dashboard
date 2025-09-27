import FilterSidebar from '../FilterSidebar';

export default function FilterSidebarExample() {
  const handleClose = () => console.log('Filter sidebar closed');

  return (
    <div className="max-w-sm">
      <FilterSidebar onClose={handleClose} />
    </div>
  );
}