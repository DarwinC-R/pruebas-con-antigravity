"use client";

import { useState, useMemo } from "react";
import { products, Product } from "@/data/products";

interface CartItem extends Product {
    quantity: number;
}

export default function Home() {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isOrderPlaced, setIsOrderPlaced] = useState(false);
    const [filterType, setFilterType] = useState<string>("todos");
    const [sortBy, setSortBy] = useState<string>("default");

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const addToCart = (product: Product) => {
        setCartItems(prev => {
            const existingItem = prev.find(item => item.id === product.id);
            if (existingItem) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id: number) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id: number, delta: number) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const handleCheckout = () => {
        setIsCartOpen(false);
        setIsOrderPlaced(true);
        setCartItems([]);
    };

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        if (filterType !== "todos") {
            result = result.filter(p => {
                const tag = p.id % 2 === 0 ? 'exclusivo' : 'nuevo';
                return tag === filterType;
            });
        }

        if (sortBy === "price-asc") {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-desc") {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === "name") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        }

        return result;
    }, [filterType, sortBy]);

    // Top 3 products for Trends
    const trendingProducts = products.slice(0, 3);

    return (
        <div className="min-h-screen">
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>VIBE STORE</div>
                    <div className="hidden md:flex gap-8 text-sm font-medium">
                        <span className="cursor-pointer hover:text-accent transition-colors" onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>Catálogo</span>
                        <span className="cursor-pointer hover:text-accent transition-colors" onClick={() => document.getElementById('trends')?.scrollIntoView({ behavior: 'smooth' })}>Tendencias</span>
                        <span className="cursor-pointer hover:text-accent transition-colors" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>Nosotros</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div
                            className="w-10 h-10 rounded-full bg-background flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors relative"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <span className="text-lg">🛒</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                                    {cartCount}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Cart Drawer Overlay */}
            {isCartOpen && (
                <div
                    className="fixed inset-0 z-[60] bg-primary/40 backdrop-blur-sm"
                    onClick={() => setIsCartOpen(false)}
                />
            )}

            {/* Cart Drawer */}
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-500 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-primary">Tu Carrito ({cartCount})</h2>
                        <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-primary transition-colors text-2xl">×</button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6">
                        {cartItems.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                <span className="text-5xl mb-4">🛍️</span>
                                <p>Tu carrito está vacío</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-4 group">
                                        <div className="w-20 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <h4 className="font-bold text-primary text-sm mb-1">{item.name}</h4>
                                                <p className="text-accent font-medium text-xs">${item.price}.00</p>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                                                    <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 flex items-center justify-center hover:bg-white rounded transition-colors">-</button>
                                                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 flex items-center justify-center hover:bg-white rounded transition-colors">+</button>
                                                </div>
                                                <button onClick={() => removeFromCart(item.id)} className="text-[10px] text-gray-400 hover:text-red-500 uppercase font-bold tracking-widest transition-colors">Eliminar</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-500 font-medium">Subtotal</span>
                            <span className="text-2xl font-light text-primary tracking-tighter">${cartTotal}.00</span>
                        </div>
                        <button
                            className="btn-primary w-full py-4 text-sm tracking-[0.2em] uppercase font-black disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={cartItems.length === 0}
                            onClick={handleCheckout}
                        >
                            Ir al Checkout
                        </button>
                    </div>
                </div>
            </div>

            {/* Order Success Modal */}
            {isOrderPlaced && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/90 backdrop-blur-xl">
                    <div className="bg-white rounded-3xl p-10 max-w-lg w-full text-center shadow-2xl scale-in-center">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">✓</div>
                        <h2 className="text-3xl font-black text-primary mb-4 italic uppercase tracking-tighter">¡Pedido Realizado!</h2>
                        <p className="text-gray-500 mb-8 leading-relaxed">
                            Gracias por confiar en **Vibe Store**. Tu selección exclusiva está en camino. Recibirás los detalles en tu correo.
                        </p>
                        <button className="btn-accent w-full py-4 uppercase font-bold tracking-widest" onClick={() => setIsOrderPlaced(false)}>
                            Seguir Explorando
                        </button>
                    </div>
                </div>
            )}

            <section className="py-20 md:py-32 text-center bg-white">
                <div className="container mx-auto px-4">
                    <div className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-8 animate-fade-in">Limited Edition</div>
                    <h2 className="text-5xl md:text-8xl font-black mb-8 text-primary tracking-tighter italic leading-none">VIBE <span className="text-accent underline underline-offset-8">2024</span></h2>
                    <p className="text-gray-500 max-w-2xl mx-auto mb-12 text-lg md:text-xl font-light leading-relaxed">
                        Curaduría de objetos que definen una era. Diseño minimalista para mentes audaces.
                    </p>
                    <button className="btn-primary px-10 py-5" onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>
                        Explorar Selección
                    </button>
                </div>
            </section>

            {/* Trends Section */}
            <section id="trends" className="py-24 bg-background overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between mb-16">
                        <h3 className="text-4xl font-black text-primary italic tracking-tighter uppercase">Tendencias<span className="text-accent">.</span></h3>
                        <div className="h-[1px] flex-1 mx-8 bg-primary/10 hidden md:block"></div>
                        <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-gray-400">Top Selection</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-1 grid-flow-row-dense">
                        {trendingProducts.map((product, idx) => (
                            <div key={`trend-${product.id}`} className={`relative group overflow-hidden ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                                <div className="aspect-square md:aspect-auto md:h-full bg-gray-100">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                                <div className="absolute bottom-0 left-0 p-8 text-white">
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">Trend #{idx + 1}</div>
                                    <h4 className="text-2xl font-black italic uppercase mb-4">{product.name}</h4>
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="text-xs font-bold uppercase tracking-widest border-b-2 border-accent pb-1 hover:text-accent transition-colors"
                                    >
                                        Ver Detalle
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <main id="catalog" className="container mx-auto px-4 py-24">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-gray-100 pb-12">
                    <div>
                        <h3 className="text-4xl font-black text-primary italic tracking-tighter uppercase">Catálogo<span className="text-accent">.</span></h3>
                        <p className="text-gray-400 text-sm mt-2">{filteredAndSortedProducts.length} piezas listas para ti</p>
                    </div>
                    <div className="flex flex-wrap gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase font-black text-gray-500 tracking-widest">Filtrar por Estilo</label>
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="px-6 py-3 bg-white border border-gray-200 rounded-2xl text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-accent cursor-pointer transition-all"
                            >
                                <option value="todos">Todos los Estilos</option>
                                <option value="nuevo">Lo más Nuevo</option>
                                <option value="exclusivo">Piezas Exclusivas</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase font-black text-gray-500 tracking-widest">Ordenar por</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-6 py-3 bg-white border border-gray-200 rounded-2xl text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-accent cursor-pointer transition-all"
                            >
                                <option value="default">Relevancia</option>
                                <option value="price-asc">Precio: Ascendente</option>
                                <option value="price-desc">Precio: Descendente</option>
                                <option value="name">Alfabético</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="catalog-grid">
                    {filteredAndSortedProducts.map((product) => (
                        <div key={product.id} className="product-card group">
                            <div className="aspect-[4/5] bg-gray-100 relative overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-6 left-6 right-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="btn-accent w-full flex items-center justify-center gap-2"
                                    >
                                        <span>Añadir al Carrito</span>
                                        <span className="text-sm">+</span>
                                    </button>
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="text-[10px] text-accent font-black uppercase tracking-[0.2em] mb-3">{product.id % 2 === 0 ? 'Exclusivo' : 'Nuevo'}</div>
                                <h4 className="font-bold text-xl text-primary mb-3 group-hover:text-accent transition-colors">{product.name}</h4>
                                <p className="text-gray-500 text-sm mb-6 font-light leading-relaxed line-clamp-2 h-10">{product.description}</p>
                                <div className="flex items-center justify-between mt-auto">
                                    <span className="text-2xl font-light text-primary tracking-tighter">${product.price}.00</span>
                                    <div className="flex gap-2">
                                        <div className="w-5 h-5 rounded-full border border-gray-200 bg-white" />
                                        <div className="w-5 h-5 rounded-full bg-primary" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* About Us Section */}
            <section id="about" className="py-32 bg-primary text-white relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-accent text-[10px] font-black uppercase tracking-[0.5em] mb-8">Nuestra Esencia</div>
                        <h3 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-12 leading-none">
                            Diseñamos la <span className="text-accent">Vibe</span> de una nueva generación.
                        </h3>
                        <div className="grid md:grid-cols-2 gap-12 text-lg font-light opacity-80 leading-relaxed">
                            <p>
                                En Vibe Store no vendemos objetos, curamos experiencias. Cada pieza en nuestro catálogo ha sido seleccionada por su capacidad de transformar lo cotidiano en extraordinario.
                            </p>
                            <p>
                                Fusionamos la estética minimalista con la funcionalidad más avanzada, creando un ecosistema donde el diseño y la tecnología convergen sin fricción.
                            </p>
                        </div>
                        <div className="mt-16 flex flex-wrap gap-8 items-center border-t border-white/10 pt-16">
                            <div className="flex flex-col">
                                <span className="text-4xl font-black italic text-accent leading-none">8</span>
                                <span className="text-[9px] uppercase font-bold tracking-widest mt-2 grayscale opacity-50">Piezas Únicas</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-4xl font-black italic text-accent leading-none">24k</span>
                                <span className="text-[9px] uppercase font-bold tracking-widest mt-2 grayscale opacity-50">Clientes Vibe</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-[50%] h-full bg-accent/5 -skew-x-12 translate-x-[20%] z-0" />
            </section>

            <footer className="bg-primary text-white pt-24 pb-12 border-t border-white/5">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-24">
                        <div>
                            <h5 className="text-3xl font-black mb-8 italic tracking-tighter">VIBE STORE<span className="text-accent">.</span></h5>
                            <p className="opacity-50 text-sm leading-relaxed max-w-xs font-light">
                                La síntesis definitiva entre hardware de alta gama y diseño atemporal.
                            </p>
                        </div>
                        <div>
                            <h6 className="font-bold mb-8 text-[10px] uppercase tracking-[0.3em] text-accent">Navegación</h6>
                            <ul className="space-y-4 text-sm font-medium">
                                <li className="hover:text-accent cursor-pointer transition-colors" onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}>Catálogo</li>
                                <li className="hover:text-accent cursor-pointer transition-colors" onClick={() => document.getElementById('trends')?.scrollIntoView({ behavior: 'smooth' })}>Tendencias</li>
                                <li className="hover:text-accent cursor-pointer transition-colors" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>Nosotros</li>
                            </ul>
                        </div>
                        <div>
                            <h6 className="font-bold mb-8 text-[10px] uppercase tracking-[0.3em] text-accent">Newsletter</h6>
                            <p className="text-xs opacity-50 mb-6 font-light">Recibe drop info antes que nadie.</p>
                            <div className="flex bg-white/5 rounded-2xl p-2 border border-white/10">
                                <input type="text" placeholder="Email Address" className="bg-transparent border-none focus:ring-0 flex-1 px-4 text-sm font-light" />
                                <button className="bg-accent text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-transform active:scale-95 shadow-lg shadow-accent/20">Join</button>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-[9px] uppercase tracking-[0.4em] opacity-30 italic">© 2024 Vibe Store - Protocolo de 4 Agentes</p>
                        <div className="flex gap-8 opacity-30 text-[9px] uppercase font-bold tracking-widest">
                            <span className="hover:opacity-100 cursor-pointer">Privacy</span>
                            <span className="hover:opacity-100 cursor-pointer">Terms</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
