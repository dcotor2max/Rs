import React, { useState, useRef } from 'react';
import { Page, Product, Order, InventoryItem } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { mockProducts, mockOrders, mockInventory } from './data/mockData';

import Sidebar from './components/Sidebar';
import Analytics from './pages/Analytics';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Inventory from './pages/Inventory';
import PointOfSale from './pages/PointOfSale';
import PasswordPromptModal from './components/PasswordPrompt';

function App() {
  const [currentPage, setPage] = useState<Page>('analytics');
  const [products, setProducts] = useLocalStorage<Product[]>('products', mockProducts);
  const [orders, setOrders] = useLocalStorage<Order[]>('orders', mockOrders);
  const [inventory, setInventory] = useLocalStorage<InventoryItem[]>('inventory', mockInventory);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const pendingAction = useRef<(() => void) | null>(null);

  const requireAuth = (action: () => void) => {
    pendingAction.current = action;
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = () => {
    if (pendingAction.current) {
      pendingAction.current();
    }
    setIsAuthModalOpen(false);
    pendingAction.current = null;
  };

  const handleAuthClose = () => {
    pendingAction.current = null;
    setIsAuthModalOpen(false);
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'analytics':
        return <Analytics orders={orders} products={products} inventory={inventory} setOrders={setOrders} requireAuth={requireAuth} />;
      case 'products':
        return <Products products={products} setProducts={setProducts} inventory={inventory} requireAuth={requireAuth} />;
      case 'orders':
        return <Orders orders={orders} setOrders={setOrders} products={products} />;
      case 'inventory':
        return <Inventory inventory={inventory} setInventory={setInventory} requireAuth={requireAuth} />;
      case 'pos':
        return <PointOfSale products={products} inventory={inventory} setOrders={setOrders} />;
      default:
        return <div className="text-center p-8">Page not found</div>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white" dir="rtl">
      <Sidebar currentPage={currentPage} setPage={setPage} />
      <main className="flex-1 mr-64 overflow-y-auto">
        {renderPage()}
      </main>
      <PasswordPromptModal
        isOpen={isAuthModalOpen}
        onClose={handleAuthClose}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}

export default App;