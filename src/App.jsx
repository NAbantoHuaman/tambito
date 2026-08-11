import React, { useState } from 'react';

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [checkoutStep, setCheckoutStep] = useState('home'); // 'home', 'scan', 'cart', 'success'

  const handleStartScan = () => {
    setCheckoutStep('scan');
  };

  const handleScan = () => {
    setCartCount(cartCount + 1);
    setCheckoutStep('cart');
  };

  const handlePayment = () => {
    setCheckoutStep('success');
  };

  const resetFlow = () => {
    setCartCount(0);
    setCheckoutStep('home');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex items-center justify-center font-sans text-gray-800">
      <div className="w-[425px] h-[850px] bg-gray-900 rounded-[3.5rem] p-5 shadow-2xl relative border-[10px] border-gray-800">
        <div className="w-full h-full bg-gray-50 rounded-2xl overflow-hidden relative flex flex-col">
                  
                  {/* Header App */}
                  <div className="bg-[#b10c80] text-white p-3 flex justify-between items-center rounded-t-2xl shrink-0">
                    <span className="font-black text-xl italic tracking-tighter text-yellow-400">TAMBO+</span>
                    <div className="flex-1 mx-2 flex items-center bg-white rounded-full px-2 py-1 text-gray-500">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                      <input type="text" placeholder="Buscar" className="w-full bg-transparent outline-none text-sm" />
                    </div>
                    <div className="flex items-center relative cursor-pointer" onClick={() => checkoutStep !== 'home' ? setCheckoutStep('cart') : null}>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                      {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-yellow-400 text-[#b10c80] rounded-full h-4 w-4 flex items-center justify-center text-[10px] font-bold">{cartCount}</span>}
                    </div>
                  </div>

                  {/* Vistas Dinámicas del Prototipo */}
                  <div className="flex-1 flex flex-col overflow-y-auto bg-white">
                    
                    {checkoutStep === 'home' && (
                      <div className="flex-1 flex flex-col">
                        
                        {/* Bot Section */}
                        <div className="flex p-4 gap-3 items-center">
                          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-purple-200 shrink-0 overflow-hidden shadow-inner">
                            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Tambito&backgroundColor=facc15" alt="Tambito" className="w-16 h-16" />
                          </div>
                          <div className="bg-purple-50 text-purple-900 text-sm p-3 rounded-2xl rounded-tl-none font-medium shadow-sm">
                            <p className="font-bold">Tambito</p>
                            ¡Hola! ¿En qué puedo ayudarte hoy?
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex px-4 gap-2 justify-between mb-4">
                          <button className="flex-1 bg-white border border-gray-100 shadow-sm rounded-xl py-3 px-1 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
                            <svg className="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            <span className="text-[10px] font-bold text-center leading-tight text-gray-700">OFERTAS<br/>DE HOY</span>
                          </button>
                          <button onClick={handleStartScan} className="flex-1 bg-white border border-gray-100 shadow-sm rounded-xl py-3 px-1 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
                            <svg className="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8V5a2 2 0 012-2h3m13 5V5a2 2 0 00-2-2h-3m-13 13v3a2 2 0 002 2h3m13-5v3a2 2 0 01-2 2h-3m-4-8v8m-4-8v8"></path></svg>
                            <span className="text-[10px] font-bold text-center leading-tight text-gray-700">SCANEAR<br/>Y PAGAR</span>
                          </button>
                          <button className="flex-1 bg-white border border-gray-100 shadow-sm rounded-xl py-3 px-1 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
                            <svg className="w-7 h-7 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                            <span className="text-[10px] font-bold text-center leading-tight text-gray-700">DELIVERY<br/>TAMBO</span>
                          </button>
                        </div>

                        {/* Banner Ofertas */}
                        <div className="px-4 mb-6">
                          <div className="bg-gradient-to-r from-[#b10c80] to-[#e612a5] rounded-2xl p-4 text-white shadow-md relative overflow-hidden flex flex-col justify-between min-h-[140px]">
                            <div className="absolute top-0 right-0 w-1/2 h-full">
                              <img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Gaseosa y Snacks" className="w-full h-full object-cover rounded-l-3xl shadow-[-5px_0_15px_rgba(0,0,0,0.3)] opacity-90" style={{ maskImage: 'linear-gradient(to right, transparent, black 30%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 30%)' }} />
                            </div>
                            <div className="relative z-10 w-2/3">
                              <h3 className="font-black text-lg mb-2 italic drop-shadow-md">¡OFERTAS EXCLUSIVAS DEL DÍA!</h3>
                              <p className="text-sm font-bold leading-tight drop-shadow-md">Combo Gaseosa<br/>+ Papitas</p>
                              <div className="bg-yellow-400 text-[#b10c80] font-black text-sm px-3 py-1 rounded-full inline-block mt-2 shadow-sm">S/ 7.90</div>
                            </div>
                            <div className="relative z-10 mt-3">
                              <button className="bg-[#8b0965] text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-white hover:text-[#b10c80] transition-colors border border-[#e612a5]">VER MÁS</button>
                            </div>
                          </div>
                        </div>

                        {/* Scan & Pay Section */}
                        <div className="px-4 mb-4">
                          <h3 className="font-bold text-sm mb-3 text-gray-800">SCANEAR Y PAGAR SIN FILAS</h3>
                          <div className="bg-purple-50 rounded-2xl p-4 flex gap-4 items-center border border-purple-100 overflow-hidden relative min-h-[120px]">
                            <div className="absolute right-0 top-0 w-1/2 h-full">
                              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Persona escaneando producto" className="w-full h-full object-cover opacity-80" style={{ maskImage: 'linear-gradient(to right, transparent, black 50%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 50%)' }} />
                            </div>
                            <button onClick={handleStartScan} className="relative z-10 bg-[#b10c80] text-white rounded-xl p-4 flex flex-col items-center justify-center gap-2 w-32 shrink-0 shadow-lg active:scale-95 transition-transform hover:bg-[#8b0965]">
                              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8V5a2 2 0 012-2h3m13 5V5a2 2 0 00-2-2h-3m-13 13v3a2 2 0 002 2h3m13-5v3a2 2 0 01-2 2h-3"></path></svg>
                              <span className="font-bold text-xs text-center">ESCANEAR<br/>PRODUCTO</span>
                            </button>
                          </div>
                        </div>
                        
                      </div>
                    )}

                    {checkoutStep === 'scan' && (
                      <div className="flex-1 p-4 flex flex-col items-center justify-center space-y-6 bg-gray-50">
                        <div className="text-center">
                          <h2 className="text-2xl font-bold text-gray-800">Kikin Ranti</h2>
                          <p className="text-sm text-gray-500">Escanea y evita las colas</p>
                        </div>
                        <div className="w-64 h-64 border-4 border-dashed border-purple-500 rounded-xl flex items-center justify-center bg-gray-900 relative overflow-hidden">
                          <img src="/barcode.png" alt="Código de barras" className="w-full h-full object-cover opacity-80" />
                          <div className="absolute top-1/2 w-full h-1 bg-green-400 animate-pulse shadow-[0_0_12px_4px_rgba(74,222,128,0.5)]"></div>
                        </div>
                        <button onClick={handleScan} className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-purple-700 active:scale-95 transition-transform">
                          Escaneo de Producto
                        </button>
                      </div>
                    )}

                    {checkoutStep === 'cart' && (
                      <div className="flex-1 p-4 flex flex-col bg-gray-50">
                        <h2 className="text-xl font-bold mb-4 text-[#002b49]">Tu Carrito</h2>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4 flex justify-between items-center">
                          <div className="flex items-center gap-4">
                            <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-gray-100 shadow-sm border border-gray-200">
                              <img src="/combo.png?v=2" alt="Combo" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-bold text-[#002b49] leading-tight text-lg">Combo Empanada +<br/>Bebida</p>
                              <p className="text-sm text-gray-500 mt-1">1 x S/ 9.90</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-center">
                            <span className="font-bold text-purple-700 text-sm leading-none mb-1">S/</span>
                            <span className="font-bold text-purple-700 text-base leading-none">9.90</span>
                          </div>
                        </div>
                        
                        <div className="mt-auto bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                          <div className="flex justify-between font-bold text-lg mb-6 text-[#002b49]">
                            <span>Total a pagar:</span>
                            <span>S/ 9.90</span>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <button onClick={handlePayment} className="bg-[#00E5FF] text-[#002b49] font-black py-3 rounded-lg shadow-sm hover:opacity-90 transition-opacity">Plin</button>
                            <button onClick={handlePayment} className="bg-[#52008A] text-white font-black py-3 rounded-lg shadow-sm hover:opacity-90 transition-opacity">Yape</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {checkoutStep === 'success' && (
                      <div className="flex-1 p-4 flex flex-col items-center justify-center space-y-6 text-center bg-gray-50">
                        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500">
                          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <div>
                          <h2 className="text-2xl font-black text-gray-800">¡Pago Confirmado!</h2>
                          <p className="text-gray-500 mt-2">Muestra este código al salir</p>
                        </div>
                        <div className="p-4 bg-white border-2 border-gray-200 rounded-xl">
                          {/* Simulación de QR Code */}
                          <div className="w-40 h-40 bg-[url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')] bg-cover opacity-80"></div>
                        </div>
                        <p className="text-xs text-gray-400">ID Transacción: #TK-8493</p>
                        <button onClick={resetFlow} className="mt-4 text-purple-600 font-semibold underline">Realizar otra compra</button>
                      </div>
                    )}

                  </div>

                  {/* Bottom Navigation */}
                  <div className="bg-white border-t border-gray-200 flex justify-around p-2 pb-4 text-xs font-medium text-gray-500 rounded-b-2xl shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <button onClick={resetFlow} className={`flex flex-col items-center ${checkoutStep === 'home' ? 'text-[#b10c80]' : 'hover:text-[#b10c80]'}`}>
                      <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
                      Inicio
                    </button>
                    <button className="flex flex-col items-center hover:text-[#b10c80]">
                      <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
                      Ofertas
                    </button>
                    <button className="flex flex-col items-center hover:text-[#b10c80]">
                      <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                      Delivery
                    </button>
                    <button className="flex flex-col items-center hover:text-[#b10c80]">
                      <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                      Perfil
                    </button>
                  </div>

                </div>
              </div>
            </div>
          );
        }
