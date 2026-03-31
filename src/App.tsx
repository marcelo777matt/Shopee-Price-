/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  Calculator, 
  TrendingUp, 
  Percent, 
  DollarSign,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Product {
  id: string;
  name: string;
  cost: number;
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([
    { id: crypto.randomUUID(), name: 'Product 1', cost: 0 }
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const addProduct = () => {
    setProducts([
      ...products,
      { id: crypto.randomUUID(), name: `Product ${products.length + 1}`, cost: 0 }
    ]);
  };

  const removeProduct = (id: string) => {
    if (products.length === 1) {
      setProducts([{ id: crypto.randomUUID(), name: 'Product 1', cost: 0 }]);
      return;
    }
    setProducts(products.filter(p => p.id !== id));
  };

  const updateProduct = (id: string, field: keyof Product, value: string | number) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        return { ...p, [field]: value };
      }
      return p;
    }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP'
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#212529] font-sans selection:bg-orange-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Calculator className="text-white w-5 h-5" />
            </div>
            <h1 className="font-bold text-xl tracking-tight">Shopee Price <span className="text-orange-500">Calculator</span></h1>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-400 font-medium uppercase tracking-wider">
            <span>v1.0</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col gap-8">
          
          {/* Info Section */}
          <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="bg-blue-50 p-3 rounded-xl">
              <Info className="text-blue-500 w-6 h-6" />
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-lg mb-1">How does the calculation work?</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                The final price is calculated by adding <span className="font-medium text-gray-700">20% Shopee fee</span> and <span className="font-medium text-gray-700">50% profit margin</span> on top of the product cost. 
                The simplified formula is: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-orange-600 font-mono">Cost × 1.7</code>.
              </p>
            </div>
          </section>

          {/* Calculator List */}
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {products.map((product, index) => {
                const shopeeFee = product.cost * 0.2;
                const profit = product.cost * 0.5;
                const finalPrice = product.cost * 1.7;

                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                  >
                    <div className="p-6 flex flex-col lg:flex-row gap-6">
                      {/* Input Section */}
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Item #{index + 1}</span>
                          <button 
                            onClick={() => removeProduct(product.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Product Name</label>
                            <input 
                              type="text"
                              value={product.name}
                              onChange={(e) => updateProduct(product.id, 'name', e.target.value)}
                              placeholder="Ex: Cotton T-Shirt"
                              className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-500/20 transition-all outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Product Cost (₱)</label>
                            <div className="relative">
                              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₱</span>
                              <input 
                                type="number"
                                value={product.cost || ''}
                                onChange={(e) => updateProduct(product.id, 'cost', parseFloat(e.target.value) || 0)}
                                placeholder="0.00"
                                className="w-full bg-gray-50 border-none rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-orange-500/20 transition-all outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Divider for Mobile */}
                      <div className="h-px bg-gray-50 lg:hidden" />
                      <div className="hidden lg:block w-px bg-gray-50" />

                      {/* Results Section */}
                      <div className="flex-1 grid grid-cols-2 gap-4">
                        <div className="bg-gray-50/50 rounded-xl p-4 flex flex-col justify-between">
                          <div className="flex items-center gap-2 text-gray-400 mb-1">
                            <Percent size={14} />
                            <span className="text-[10px] font-bold uppercase tracking-wider">Shopee Fee (20%)</span>
                          </div>
                          <span className="text-lg font-semibold text-gray-700">{formatCurrency(shopeeFee)}</span>
                        </div>
                        
                        <div className="bg-gray-50/50 rounded-xl p-4 flex flex-col justify-between">
                          <div className="flex items-center gap-2 text-gray-400 mb-1">
                            <TrendingUp size={14} />
                            <span className="text-[10px] font-bold uppercase tracking-wider">Profit (50%)</span>
                          </div>
                          <span className="text-lg font-semibold text-green-600">{formatCurrency(profit)}</span>
                        </div>

                        <div className="col-span-2 bg-orange-50 rounded-xl p-5 flex items-center justify-between group">
                          <div>
                            <div className="flex items-center gap-2 text-orange-400 mb-1">
                              <DollarSign size={14} />
                              <span className="text-[10px] font-bold uppercase tracking-wider">Suggested Selling Price</span>
                            </div>
                            <span className="text-2xl font-bold text-orange-600">{formatCurrency(finalPrice)}</span>
                          </div>
                          <button 
                            onClick={() => copyToClipboard(finalPrice.toFixed(2), product.id)}
                            className="bg-white text-orange-500 p-3 rounded-xl shadow-sm hover:shadow-md active:scale-95 transition-all border border-orange-100"
                          >
                            {copiedId === product.id ? <Check size={20} /> : <Copy size={20} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Add Button */}
            <button 
              onClick={addProduct}
              className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:text-orange-500 hover:border-orange-200 hover:bg-orange-50/30 transition-all flex items-center justify-center gap-2 font-medium"
            >
              <Plus size={20} />
              Add another product
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-400 text-xs">
          © {new Date().getFullYear()} Shopee Price Calculator. Developed to speed up your pricing.
        </p>
      </footer>
    </div>
  );
}
