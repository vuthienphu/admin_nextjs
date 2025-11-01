export const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-800">Quản lý cửa hàng</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};