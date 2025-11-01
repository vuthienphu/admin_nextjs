export default function DashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded border border-gray-200">
          <h3 className="text-sm font-medium text-gray-600">Orders</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">5</p>
        </div>
        
        <div className="bg-white p-4 rounded border border-gray-200">
          <h3 className="text-sm font-medium text-gray-600">Users</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">2</p>
        </div>
        
        <div className="bg-white p-4 rounded border border-gray-200">
          <h3 className="text-sm font-medium text-gray-600">Products</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">5</p>
        </div>
      </div>
    </div>
  );
}