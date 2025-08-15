import React, { useState, useContext, createContext } from 'react';
import { 
  User, ShoppingCart, FileText, Users, Package, Settings, 
  Plus, Search, Filter, Eye, Edit, Trash2, CheckCircle, 
  XCircle, Clock, Send, Download, Bell, Menu, X 
} from 'lucide-react';

// Context para manejar el estado global
const AppContext = createContext();

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp debe ser usado dentro de AppProvider');
  }
  return context;
};

// Datos de ejemplo
const mockData = {
  currentUser: {
    id: '1',
    name: 'Juan Pérez',
    role: 'VENDEDOR',
    email: 'juan@empresa.com'
  },
  products: [
    {
      id: '1',
      name: 'Camisa Administrativo Femenino',
      silhouette: 'CAMISA',
      usage: 'ADMINISTRATIVO',
      gender: 'FEMENINO',
      sleeveType: 'LARGA',
      basePrice: 45000,
      image: '/api/placeholder/150/150'
    },
    {
      id: '2',
      name: 'Pantalón Operativo Masculino',
      silhouette: 'PANTALON',
      usage: 'OPERATIVO',
      gender: 'MASCULINO',
      sleeveType: null,
      basePrice: 65000,
      image: '/api/placeholder/150/150'
    },
    {
      id: '3',
      name: 'Overol Operativo Masculino',
      silhouette: 'OVEROL',
      usage: 'OPERATIVO',
      gender: 'MASCULINO',
      sleeveType: 'LARGA',
      basePrice: 120000,
      image: '/api/placeholder/150/150'
    }
  ],
  customers: [
    { id: '1', name: 'Empresa ABC S.A.S.', email: 'compras@abc.com', phone: '+57 300 123 4567' },
    { id: '2', name: 'Corporación XYZ', email: 'adquisiciones@xyz.com', phone: '+57 310 987 6543' }
  ],
  quotes: [
    {
      id: '1',
      quoteNumber: 'COT-2024-001',
      customer: 'Empresa ABC S.A.S.',
      total: 2340000,
      status: 'SENT',
      createdAt: '2024-01-15',
      validUntil: '2024-02-15'
    },
    {
      id: '2',
      quoteNumber: 'COT-2024-002',
      customer: 'Corporación XYZ',
      total: 1890000,
      status: 'APPROVED',
      createdAt: '2024-01-18',
      validUntil: '2024-02-18'
    }
  ]
};

// Componente Layout
const Layout = ({ children }) => {
  const { sidebarOpen, setSidebarOpen, currentView, setCurrentView } = useApp();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Package },
    { id: 'products', label: 'Productos', icon: Package },
    { id: 'quotes', label: 'Cotizaciones', icon: FileText },
    { id: 'orders', label: 'Pedidos', icon: ShoppingCart },
    { id: 'customers', label: 'Clientes', icon: Users },
    { id: 'settings', label: 'Configuración', icon: Settings }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`bg-white shadow-lg transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h1 className={`font-bold text-xl text-blue-600 ${sidebarOpen ? 'block' : 'hidden'}`}>
              UniformSys
            </h1>
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
        
        <nav className="p-4">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center p-3 mb-2 rounded-lg transition-colors ${
                  currentView === item.id 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <Icon size={20} />
                <span className={`ml-3 ${sidebarOpen ? 'block' : 'hidden'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-gray-800 capitalize">
              {currentView === 'dashboard' ? 'Dashboard' : currentView}
            </h2>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-800">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {mockData.currentUser.name.charAt(0)}
                </div>
                <span className="text-sm font-medium">{mockData.currentUser.name}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

// Dashboard Component
const Dashboard = () => {
  const stats = [
    { title: 'Cotizaciones Activas', value: '12', color: 'bg-blue-500', icon: FileText },
    { title: 'Pedidos en Proceso', value: '8', color: 'bg-green-500', icon: ShoppingCart },
    { title: 'Productos Disponibles', value: '45', color: 'bg-purple-500', icon: Package },
    { title: 'Clientes Activos', value: '23', color: 'bg-orange-500', icon: Users }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Cotizaciones Recientes</h3>
          <div className="space-y-4">
            {mockData.quotes.slice(0, 3).map(quote => (
              <div key={quote.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium">{quote.quoteNumber}</p>
                  <p className="text-sm text-gray-600">{quote.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${quote.total.toLocaleString()}</p>
                  <StatusBadge status={quote.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Productos Más Cotizados</h3>
          <div className="space-y-4">
            {mockData.products.slice(0, 3).map(product => (
              <div key={product.id} className="flex items-center p-3 bg-gray-50 rounded">
                <div className="w-12 h-12 bg-gray-200 rounded-lg mr-3"></div>
                <div className="flex-1">
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-gray-600">${product.basePrice.toLocaleString()}</p>
                </div>
                <div className="text-sm text-gray-500">15 veces</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Products Component
const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar productos..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-50">
            <Filter size={20} className="mr-2" />
            Filtros
          </button>
        </div>
        <button
          onClick={() => setShowProductModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} className="mr-2" />
          Nuevo Producto
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockData.products.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="h-48 bg-gray-200 flex items-center justify-center">
              <Package size={48} className="text-gray-400" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <div className="space-y-1 text-sm text-gray-600 mb-3">
                <p><span className="font-medium">Silueta:</span> {product.silhouette}</p>
                <p><span className="font-medium">Uso:</span> {product.usage}</p>
                <p><span className="font-medium">Género:</span> {product.gender}</p>
                {product.sleeveType && (
                  <p><span className="font-medium">Manga:</span> {product.sleeveType}</p>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-600">
                  ${product.basePrice.toLocaleString()}
                </span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Eye size={16} />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-50 rounded">
                    <Edit size={16} />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Quotes Component
const Quotes = () => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar cotizaciones..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Todos los estados</option>
            <option>Borrador</option>
            <option>Enviada</option>
            <option>Aprobada</option>
            <option>Rechazada</option>
          </select>
        </div>
        <button
          onClick={() => setShowQuoteModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} className="mr-2" />
          Nueva Cotización
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Número
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockData.quotes.map(quote => (
                <tr key={quote.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {quote.quoteNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {quote.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${quote.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={quote.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {quote.createdAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye size={16} />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Download size={16} />
                      </button>
                      <button className="text-purple-600 hover:text-purple-900">
                        <Send size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quote Creation Modal */}
      {showQuoteModal && (
        <QuoteModal onClose={() => setShowQuoteModal(false)} />
      )}
    </div>
  );
};

// Quote Creation Modal
const QuoteModal = ({ onClose }) => {
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [quoteItems, setQuoteItems] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);

  const addProduct = () => {
    setQuoteItems([...quoteItems, {
      id: Date.now(),
      productId: '',
      quantity: 1,
      ribbon: 'NONE',
      zipper: 'NORMAL',
      fabric: 'COTTON'
    }]);
  };

  const removeProduct = (id) => {
    setQuoteItems(quoteItems.filter(item => item.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full m-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Nueva Cotización</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>
          
          {/* Steps */}
          <div className="flex items-center mt-4 space-x-4">
            {[1, 2, 3].map(step => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-12 h-0.5 ${currentStep > step ? 'bg-blue-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6">
          {currentStep === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Información del Cliente</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cliente
                  </label>
                  <select
                    value={selectedCustomer}
                    onChange={(e) => setSelectedCustomer(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Seleccionar cliente</option>
                    {mockData.customers.map(customer => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Válida hasta
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Productos</h3>
                <button
                  onClick={addProduct}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus size={16} className="mr-2" />
                  Agregar Producto
                </button>
              </div>
              
              {quoteItems.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No hay productos agregados. Haz clic en "Agregar Producto" para comenzar.
                </div>
              ) : (
                <div className="space-y-4">
                  {quoteItems.map(item => (
                    <ProductSelector
                      key={item.id}
                      item={item}
                      onRemove={() => removeProduct(item.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Resumen de Cotización</h3>
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-medium">Cliente:</span>
                  <span>{mockData.customers.find(c => c.id === selectedCustomer)?.name || 'Sin seleccionar'}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span>$2,340,000</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t flex justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          <div className="space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
            {currentStep < 3 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Siguiente
              </button>
            ) : (
              <button
                onClick={() => {
                  alert('Cotización creada exitosamente');
                  onClose();
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Crear Cotización
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Product Selector Component
const ProductSelector = ({ item, onRemove }) => {
  return (
    <div className="border rounded-lg p-4">
      <div className="flex justify-between items-start mb-4">
        <h4 className="font-medium">Producto {item.id}</h4>
        <button
          onClick={onRemove}
          className="text-red-600 hover:text-red-800"
        >
          <Trash2 size={16} />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Producto
          </label>
          <select className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Seleccionar</option>
            {mockData.products.map(product => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cantidad
          </label>
          <input
            type="number"
            min="1"
            defaultValue={item.quantity}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cinta
          </label>
          <select
            value={item.ribbon}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="NONE">Ninguna</option>
            <option value="BRAZOS">En brazos</option>
            <option value="PECHO">En pecho</option>
            <option value="ESPALDA">En espalda</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cremallera
          </label>
          <select
            value={item.zipper}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="NORMAL">Normal</option>
            <option value="DIELECTRICA">Dieléctrica</option>
            <option value="IGNIFUGA">Ignífuga</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tela
          </label>
          <select
            value={item.fabric}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="COTTON">Algodón</option>
            <option value="INHERENTE">Inherente</option>
            <option value="ANTIFLAMA">Antiflama</option>
          </select>
        </div>
        
        <div className="flex items-end">
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Precio Unitario
            </label>
            <div className="px-3 py-2 bg-gray-50 border rounded text-right font-semibold">
              $65,000
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Status Badge Component
const StatusBadge = ({ status }) => {
  const statusConfig = {
    DRAFT: { label: 'Borrador', color: 'bg-gray-100 text-gray-800' },
    SENT: { label: 'Enviada', color: 'bg-blue-100 text-blue-800' },
    APPROVED: { label: 'Aprobada', color: 'bg-green-100 text-green-800' },
    REJECTED: { label: 'Rechazada', color: 'bg-red-100 text-red-800' },
    EXPIRED: { label: 'Expirada', color: 'bg-yellow-100 text-yellow-800' }
  };

  const config = statusConfig[status] || statusConfig.DRAFT;
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  );
};

// Customers Component
const Customers = () => {
  const [showCustomerModal, setShowCustomerModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar clientes..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <button
          onClick={() => setShowCustomerModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} className="mr-2" />
          Nuevo Cliente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockData.customers.map(customer => (
          <div key={customer.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {customer.name.charAt(0)}
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                  <Eye size={16} />
                </button>
                <button className="p-2 text-gray-600 hover:bg-gray-50 rounded">
                  <Edit size={16} />
                </button>
                <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <h3 className="font-semibold text-lg mb-2">{customer.name}</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p><span className="font-medium">Email:</span> {customer.email}</p>
              <p><span className="font-medium">Teléfono:</span> {customer.phone}</p>
            </div>
            
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Cotizaciones:</span>
                <span className="font-medium">3</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Pedidos:</span>
                <span className="font-medium">2</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Customer Modal */}
      {showCustomerModal && (
        <CustomerModal onClose={() => setShowCustomerModal(false)} />
      )}
    </div>
  );
};

// Customer Modal Component
const CustomerModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full m-4">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Nuevo Cliente</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de la empresa *
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Empresa ABC S.A.S."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                NIT
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="123456789-0"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="contacto@empresa.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono
              </label>
              <input
                type="tel"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+57 300 123 4567"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del contacto
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Juan Pérez"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ciudad
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Bucaramanga"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dirección
              </label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Calle 45 # 123-45, Barrio Centro"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-t flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              alert('Cliente creado exitosamente');
              onClose();
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Crear Cliente
          </button>
        </div>
      </div>
    </div>
  );
};

// Orders Component
const Orders = () => {
  const orders = [
    {
      id: '1',
      orderNumber: 'PED-2024-001',
      customer: 'Empresa ABC S.A.S.',
      total: 2340000,
      status: 'IN_PRODUCTION',
      createdAt: '2024-01-20',
      deliveryDate: '2024-02-15'
    },
    {
      id: '2',
      orderNumber: 'PED-2024-002',
      customer: 'Corporación XYZ',
      total: 1890000,
      status: 'READY',
      createdAt: '2024-01-22',
      deliveryDate: '2024-02-10'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      IN_PRODUCTION: 'bg-blue-100 text-blue-800',
      READY: 'bg-green-100 text-green-800',
      DELIVERED: 'bg-gray-100 text-gray-800',
      CANCELLED: 'bg-red-100 text-red-800'
    };
    return colors[status] || colors.PENDING;
  };

  const getStatusLabel = (status) => {
    const labels = {
      PENDING: 'Pendiente',
      IN_PRODUCTION: 'En Producción',
      READY: 'Listo',
      DELIVERED: 'Entregado',
      CANCELLED: 'Cancelado'
    };
    return labels[status] || status;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar pedidos..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Todos los estados</option>
            <option>Pendiente</option>
            <option>En Producción</option>
            <option>Listo</option>
            <option>Entregado</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Número
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha Entrega
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.orderNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${order.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.deliveryDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye size={16} />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <CheckCircle size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Configura Component
const Configura = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Configuración de Precios</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              IVA (%)
            </label>
            <input
              type="number"
              defaultValue="19"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descuento por volumen (%) - Más de 50 unidades
            </label>
            <input
              type="number"
              defaultValue="10"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Multiplicadores de Precio</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">Cintas Reflectivas</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Brazos', 'Pecho', 'Espalda'].map(type => (
                <div key={type}>
                  <label className="block text-sm text-gray-600 mb-1">{type}</label>
                  <input
                    type="number"
                    step="0.1"
                    defaultValue="1.15"
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Tipos de Cremallera</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Dieléctrica', 'Ignífuga'].map(type => (
                <div key={type}>
                  <label className="block text-sm text-gray-600 mb-1">{type}</label>
                  <input
                    type="number"
                    step="0.1"
                    defaultValue="1.25"
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Tipos de Tela</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Inherente', 'Antiflama'].map(type => (
                <div key={type}>
                  <label className="block text-sm text-gray-600 mb-1">{type}</label>
                  <input
                    type="number"
                    step="0.1"
                    defaultValue="1.35"
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Guardar Configuración
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Información de la Empresa</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la empresa
            </label>
            <input
              type="text"
              defaultValue="Uniformes Corporativos S.A.S."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              NIT
            </label>
            <input
              type="text"
              defaultValue="900123456-7"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              defaultValue="ventas@uniformes.com"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teléfono
            </label>
            <input
              type="tel"
              defaultValue="+57 7 123 4567"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dirección
            </label>
            <input
              type="text"
              defaultValue="Calle 36 # 15-25, Centro, Bucaramanga"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="mt-6">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Actualizar Información
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const contextValue = {
    currentView,
    setCurrentView,
    sidebarOpen,
    setSidebarOpen
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'products':
        return <Products />;
      case 'quotes':
        return <Quotes />;
      case 'orders':
        return <Orders />;
      case 'customers':
        return <Customers />;
      case 'settings':
        return <Configura />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppContext.Provider value={contextValue}>
      <Layout>
        {renderCurrentView()}
      </Layout>
    </AppContext.Provider>
  );
};

export default App;
