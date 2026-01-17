
import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  ShoppingBag, Menu, X, Trash2, Plus, Minus, User, LayoutDashboard, Package, 
  LogOut, Loader2, RefreshCw, ChevronLeft, ShieldCheck, 
  MessageCircle, Copy, CheckCircle2, QrCode, PlusCircle, Edit3, Image as ImageIcon, Facebook,
  Tag,
  Percent,
  MapPin,
  Phone,
  Layers,
  Palette,
  Type
} from 'lucide-react';

import { Product, CartItem, Order } from './types';
import { INITIAL_PRODUCTS } from './constants';
import { supabase } from './supabaseClient';

// --- Shared Components ---

const Button = ({ children, className = '', variant = 'primary', loading = false, ...props }: any) => {
  const variants: Record<string, string> = {
    primary: 'bg-neon-blue text-black font-bold hover:brightness-110 transition-all duration-300 shadow-[0_0_15px_rgba(0,242,255,0.4)] disabled:opacity-50',
    outline: 'border border-neon-blue text-[#00f2ff] font-bold hover:bg-neon-blue hover:text-black transition-all duration-300 disabled:opacity-50',
    whatsapp: 'bg-[#25D366] text-white font-bold hover:brightness-110 transition-all duration-300 shadow-[0_0_15px_rgba(37,211,102,0.4)]'
  };
  return (
    <button 
      disabled={loading}
      className={`px-6 py-3 rounded-sm uppercase tracking-wider font-futuristic text-sm flex items-center justify-center gap-2 ${variants[variant]} ${className}`} 
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
};

const SectionHeading = ({ children, subtitle }: { children?: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12 text-center">
    <h2 className="text-4xl md:text-5xl font-futuristic font-black italic text-metallic mb-2 tracking-tighter uppercase">
      {children}
    </h2>
    {subtitle && <p className="text-[#00f2ff] font-bold tracking-[0.2em] text-xs uppercase">{subtitle}</p>}
    <div className="w-24 h-1 bg-neon-blue mx-auto mt-6 shadow-[0_0_10px_#00f2ff]"></div>
  </div>
);

// --- Layouts ---

const MainLayout = ({ children, cartCount }: { children?: React.ReactNode, cartCount: number }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const handleSupportWhatsApp = () => {
    window.open('https://wa.me/5591991483436', '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      <nav className="fixed w-full z-50 bg-[#0a0a0a]/95 backdrop-blur-lg border-b border-[#2a2a2a] py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="text-2xl font-futuristic font-black italic tracking-tighter flex items-center group">
            <span className="text-white group-hover:text-gray-300 transition-colors">IRON</span>
            <span className="text-[#00f2ff] ml-1 drop-shadow-[0_0_8px_rgba(0,242,255,0.6)]">PULSE</span>
          </Link>

          <div className="hidden md:flex space-x-8 uppercase font-futuristic text-xs tracking-[0.2em] font-bold">
            <Link to="/" className={`hover:text-[#00f2ff] transition-all ${location.pathname === '/' ? 'text-[#00f2ff] border-b-2 border-[#00f2ff] pb-1' : 'text-gray-400'}`}>Início</Link>
            <Link to="/shop" className={`hover:text-[#00f2ff] transition-all ${location.pathname === '/shop' ? 'text-[#00f2ff] border-b-2 border-[#00f2ff] pb-1' : 'text-gray-400'}`}>Produtos</Link>
            <Link to="/about" className={`hover:text-[#00f2ff] transition-all ${location.pathname === '/about' ? 'text-[#00f2ff] border-b-2 border-[#00f2ff] pb-1' : 'text-gray-400'}`}>A Marca</Link>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/cart" className="relative group p-2">
              <ShoppingBag className="w-6 h-6 text-white group-hover:text-[#00f2ff] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-neon-blue text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-[#0a0a0a] animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-white">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0a0a0a] flex flex-col items-center justify-center space-y-10 text-3xl font-futuristic font-black italic uppercase">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-[#00f2ff] tracking-tighter transition-all">Início</Link>
          <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="hover:text-[#00f2ff] tracking-tighter transition-all">Produtos</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-[#00f2ff] tracking-tighter transition-all">A Marca</Link>
          <button onClick={() => setIsMenuOpen(false)} className="mt-12 text-gray-500 hover:text-red-500 uppercase text-xs font-bold tracking-widest">Fechar Terminal</button>
        </div>
      )}

      <main className="flex-grow pt-24">{children}</main>

      <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-20 mt-20">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="space-y-6">
            <div className="text-3xl font-futuristic font-black italic tracking-tighter">
              <span className="text-white">IRON</span><span className="text-[#00f2ff]">PULSE</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed uppercase tracking-widest text-[10px]">
              Produtos de elite para alta performance. Forjado na dor, desenhado para o futuro.
            </p>
          </div>
          <div>
            <h4 className="font-futuristic font-bold uppercase text-white mb-8 text-xs tracking-widest text-[#00f2ff]">Links Rápidos</h4>
            <ul className="space-y-4 text-gray-500 text-[11px] font-bold uppercase tracking-widest">
              <li><Link to="/shop" className="hover:text-white transition-colors">Catálogo</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Manifesto</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors">Acesso Restrito</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-futuristic font-bold uppercase text-white mb-8 text-xs tracking-widest text-[#00f2ff]">Suporte</h4>
            <ul className="space-y-4 text-gray-500 text-[11px] font-bold uppercase tracking-widest">
              <li onClick={handleSupportWhatsApp} className="hover:text-white cursor-pointer">Rastreamento</li>
              <li onClick={handleSupportWhatsApp} className="hover:text-white cursor-pointer">Trocas Hardcore</li>
            </ul>
          </div>
          <div>
            <h4 className="font-futuristic font-bold uppercase text-white mb-8 text-xs tracking-widest text-[#00f2ff]">Social Hub</h4>
            <div className="flex justify-center md:justify-start space-x-6">
              <a href="https://www.instagram.com/ironpulsestyle" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00f2ff] transition-all uppercase text-[10px] font-black">Instagram</a>
              <a href="https://www.facebook.com/people/IRON-PULSE/61586197041480/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#00f2ff] transition-all uppercase text-[10px] font-black flex items-center gap-1">Facebook</a>
            </div>
          </div>
        </div>
        <div className="text-center mt-20 text-gray-700 text-[9px] font-bold uppercase tracking-[0.5em]">
          © 2024 IRON PULSE. NO EXCUSES. NO LIMITS.
        </div>
      </footer>
    </div>
  );
};

// --- Store Pages ---

const ProductCard = ({ product }: any) => {
  const navigate = useNavigate();
  const mainImage = Array.isArray(product.images) && product.images.length > 0 
    ? product.images[0] 
    : 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=800';
  
  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="group bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#00f2ff]/50 transition-all duration-500 cursor-pointer relative overflow-hidden"
    >
      <div className="aspect-[3/4] overflow-hidden">
        <img src={mainImage} alt={product.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
      </div>
      <div className="p-6">
        <p className="text-[#00f2ff] text-[9px] font-black uppercase tracking-[0.3em] mb-2">{product.category}</p>
        <h3 className="text-white font-futuristic font-bold italic uppercase text-lg group-hover:text-[#00f2ff] transition-colors">{product.name}</h3>
        <div className="mt-4 flex items-center gap-3">
          {product.promoPrice ? (
            <>
              <p className="text-2xl font-futuristic font-black text-[#00f2ff] italic">R$ {product.promoPrice}</p>
              <p className="text-sm font-futuristic font-bold text-gray-500 line-through italic">R$ {product.price}</p>
            </>
          ) : (
            <p className="text-2xl font-futuristic font-black text-white italic">R$ {product.price}</p>
          )}
        </div>
      </div>
      {product.promoPrice && (
        <div className="absolute top-4 right-4 bg-red-600 text-white text-[9px] font-black px-3 py-1 uppercase tracking-widest italic animate-pulse shadow-lg">Oferta</div>
      )}
    </div>
  );
};

const HomePage = ({ products }: { products: Product[] }) => {
  const navigate = useNavigate();
  const featured = products.slice(0, 4);

  return (
    <div className="space-y-24">
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover grayscale brightness-50" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl text-center md:text-left">
            <h1 className="text-7xl md:text-9xl font-futuristic font-black italic tracking-tighter leading-none mb-6">
              <span className="text-[#00f2ff] block animate-pulse-custom drop-shadow-[0_0_20px_#00f2ff]">PULSE</span>
              <span className="text-white block animate-pulse-custom">HARDCORE</span>
            </h1>
            <p className="text-xl text-gray-400 font-bold uppercase tracking-[0.4em] mb-10">Vista sua armadura. O ferro não perdoa.</p>
            <Button onClick={() => navigate('/shop')} className="px-16 py-5 text-xl">Ver Produtos</Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6">
        <SectionHeading subtitle="Engenharia Têxtil de Elite">Best Sellers</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </div>
  );
};

const ShopPage = ({ products }: { products: Product[] }) => {
  const [cat, setCat] = useState('Todos');
  const filtered = cat === 'Todos' ? products : products.filter(p => p.category === cat);

  return (
    <div className="container mx-auto px-6 py-20">
      <SectionHeading subtitle="Arsenal Completo">Produtos</SectionHeading>
      <div className="flex flex-wrap justify-center gap-4 mb-20">
        {['Todos', 'Camisetas', 'Shorts', 'Acessórios'].map(c => (
          <button key={c} onClick={() => setCat(c)} className={`px-10 py-3 font-futuristic text-[10px] font-black uppercase tracking-widest transition-all ${cat === c ? 'bg-neon-blue text-black scale-105 shadow-[0_0_20px_rgba(0,242,255,0.4)]' : 'text-gray-500 hover:text-white border border-[#1a1a1a]'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

const ProductDetailPage = ({ products, addToCart }: any) => {
  const location = useLocation();
  const prodId = location.pathname.split('/').pop();
  const product = products.find((p: Product) => p.id === prodId);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [qty, setQty] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const navigate = useNavigate();

  if (!product) return <div className="py-40 text-center font-futuristic text-white uppercase">SISTEMA: PRODUTO NÃO LOCALIZADO</div>;

  const handleAddToCart = () => {
    if (product.hasSizes && !size) return alert('SELECIONE O TAMANHO');
    if (product.hasColors && !color) return alert('SELECIONE A COR');
    
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, size, qty, color);
      setIsAdding(false);
    }, 600);
  };

  return (
    <div className="container mx-auto px-6 py-20">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-white uppercase text-[10px] font-black mb-12">
        <ChevronLeft className="w-4 h-4" /> Voltar aos Produtos
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-2">
          <img src={Array.isArray(product.images) ? product.images[0] : product.images} alt={product.name} className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700" />
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-[#00f2ff] font-black text-xs uppercase tracking-[0.5em] mb-4">{product.category}</span>
          <h1 className="text-5xl md:text-7xl font-futuristic font-black italic text-white uppercase mb-8 leading-tight tracking-tighter">{product.name}</h1>
          <div className="mb-10 flex items-center gap-4">
            {product.promoPrice ? (
              <>
                <div className="text-4xl font-futuristic font-bold text-[#00f2ff] italic">R$ {product.promoPrice}</div>
                <div className="text-xl font-futuristic font-bold text-gray-500 line-through italic">R$ {product.price}</div>
              </>
            ) : (
              <div className="text-4xl font-futuristic font-bold text-[#00f2ff] italic">R$ {product.price}</div>
            )}
          </div>
          <p className="text-gray-500 text-sm leading-loose uppercase tracking-widest mb-12 border-l-2 border-[#00f2ff] pl-6">{product.description}</p>
          
          {product.hasSizes && (
            <div className="mb-10">
              <p className="text-white font-futuristic font-bold text-[10px] uppercase mb-4 tracking-[0.2em]">Selecione o Tamanho</p>
              <div className="flex gap-4">
                {product.sizes.map((s: string) => (
                  <button key={s} onClick={() => setSize(s)} className={`w-14 h-14 flex items-center justify-center font-bold text-xs border transition-all ${size === s ? 'bg-neon-blue border-neon-blue text-black scale-110 shadow-[0_0_15px_#00f2ff]' : 'border-[#1a1a1a] text-gray-500 hover:border-white hover:text-white'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.hasColors && (
            <div className="mb-10">
              <p className="text-white font-futuristic font-bold text-[10px] uppercase mb-4 tracking-[0.2em]">Selecione a Cor</p>
              <div className="flex flex-wrap gap-4">
                {product.colors.map((c: string) => (
                  <button key={c} onClick={() => setColor(c)} className={`px-6 py-3 flex items-center justify-center font-bold text-xs border transition-all uppercase tracking-widest ${color === c ? 'bg-neon-blue border-neon-blue text-black scale-110 shadow-[0_0_15px_#00f2ff]' : 'border-[#1a1a1a] text-gray-500 hover:border-white hover:text-white'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-6">
            <div className="flex items-center bg-[#0a0a0a] border border-[#1a1a1a] p-1">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-4 text-gray-500 hover:text-white"><Minus className="w-4 h-4" /></button>
              <span className="w-10 text-center text-white font-black">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-4 text-gray-500 hover:text-white"><Plus className="w-4 h-4" /></button>
            </div>
            <Button onClick={handleAddToCart} loading={isAdding} className="flex-grow py-5">
              Adicionar à Bag
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Checkout Page ---

const CheckoutPage = ({ cart, clearCart }: any) => {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [orderData, setOrderData] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const total = cart.reduce((acc: number, item: CartItem) => acc + (item.promoPrice || item.price) * item.quantity, 0);

  const PIX_KEY = 'ironpulsefit.style@gmail.com';
  const WHATSAPP_NUMBER = '5591991483436';

  const handleFinalize = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newOrderId = Math.random().toString(36).substr(2, 9).toUpperCase();
      const payload = {
        id: newOrderId,
        customerName: formData.name,
        customerPhone: formData.phone,
        customerAddress: formData.address,
        items: cart,
        total: total,
        status: 'Pendente',
        paymentMethod: 'Pix',
        createdAt: new Date().toISOString()
      };
      
      await supabase.from('orders').insert([payload]);

      setOrderId(newOrderId);
      setOrderData(payload);
      setLoading(false);
      clearCart();
    } catch (e) {
      alert("ERRO AO GERAR PEDIDO. TENTE NOVAMENTE.");
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(PIX_KEY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openWhatsApp = () => {
    const itemsList = orderData.items.map((i: CartItem) => `- ${i.name}${i.selectedColor ? ` (Cor: ${i.selectedColor})` : ''}${i.selectedSize ? ` (Tam: ${i.selectedSize})` : ''} x${i.quantity}`).join('\n');
    const text = encodeURIComponent(
      `*NOVO PEDIDO IRON PULSE #${orderId}*\n\n` +
      `*Atleta:* ${formData.name}\n` +
      `*Telefone:* ${formData.phone}\n` +
      `*Endereço:* ${formData.address}\n\n` +
      `*Itens:*\n${itemsList}\n\n` +
      `*Total:* R$ ${total.toFixed(2)}\n\n` +
      `_Estou enviando o comprovante do Pix em anexo._`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  if (orderId) {
    return (
      <div className="container mx-auto px-6 py-20 max-w-2xl text-center">
        <div className="bg-[#0a0a0a] border border-[#00f2ff]/30 p-12 space-y-8 animate-in zoom-in-95">
          <CheckCircle2 className="w-20 h-20 text-[#00f2ff] mx-auto animate-bounce" />
          <SectionHeading subtitle={`Pedido #${orderId} Gerado`}>Finalize seu Pagamento</SectionHeading>
          
          <div className="bg-[#111] p-8 border border-[#1a1a1a] space-y-6">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-relaxed">
              Escaneie o QR Code abaixo ou use a chave Pix e envie o comprovante no WhatsApp.
            </p>
            
            <div className="bg-white p-4 w-64 h-64 mx-auto border-4 border-[#00f2ff]">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${PIX_KEY}`} 
                alt="QR Code Pix" 
                className="w-full h-full"
              />
            </div>

            <div className="pt-4 space-y-4">
              <p className="text-white text-[10px] font-black uppercase tracking-[0.3em]">Chave Pix (E-mail)</p>
              <div className="flex items-center gap-2 bg-[#050505] border border-[#2a2a2a] px-4 py-3">
                <span className="flex-grow text-[#00f2ff] font-bold text-sm truncate">{PIX_KEY}</span>
                <button onClick={copyToClipboard} className="text-gray-500 hover:text-white transition-colors">
                  {copied ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Button variant="whatsapp" className="py-5 text-lg" onClick={openWhatsApp}>
              <MessageCircle className="w-6 h-6" /> Confirmar no WhatsApp
            </Button>
            <Link to="/" className="text-gray-500 hover:text-white uppercase text-[10px] font-black tracking-widest">
              Voltar para a Loja
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-20 max-w-4xl">
      <SectionHeading subtitle="Operação de Elite Ativada">Identificação do Atleta</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <form onSubmit={handleFinalize} className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-white font-futuristic font-bold italic uppercase text-lg mb-8 flex items-center gap-2">
              <User className="w-5 h-5 text-[#00f2ff]" /> Cadastro de Pedido
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest ml-1">Nome Completo</label>
                <input required placeholder="EX: CAIO CASTRO" className="w-full bg-[#111] border border-[#1a1a1a] px-6 py-4 text-white font-bold text-xs focus:border-[#00f2ff] outline-none transition-all uppercase" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest ml-1">Telefone de Contato</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                  <input required type="tel" placeholder="(91) 99999-9999" className="w-full bg-[#111] border border-[#1a1a1a] pl-12 pr-6 py-4 text-white font-bold text-xs focus:border-[#00f2ff] outline-none transition-all" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest ml-1">Endereço de Entrega</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-4 w-4 h-4 text-gray-600" />
                  <textarea required placeholder="RUA, NÚMERO, BAIRRO, CIDADE E REFERÊNCIA" className="w-full bg-[#111] border border-[#1a1a1a] pl-12 pr-6 py-4 text-white font-bold text-xs focus:border-[#00f2ff] outline-none transition-all min-h-[100px] uppercase" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-[#050505] border border-[#1a1a1a] space-y-4">
             <div className="flex items-center gap-4">
                <QrCode className="w-6 h-6 text-[#00f2ff]" />
                <p className="text-[10px] text-white font-black uppercase">Pagamento via Pix</p>
             </div>
             <p className="text-[8px] text-gray-500 uppercase font-bold leading-relaxed">
               Ao finalizar, o sistema redirecionará para o WhatsApp oficial da IRON PULSE para validação do comprovante.
             </p>
          </div>

          <Button type="submit" loading={loading} className="w-full py-5 text-lg">
            Finalizar Pedido
          </Button>
        </form>

        <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-10 h-fit sticky top-28">
          <h3 className="text-white font-futuristic font-bold italic uppercase text-lg mb-8 border-b border-[#1a1a1a] pb-4">Resumo</h3>
          <div className="space-y-4 mb-10 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {cart.map((i: CartItem) => (
              <div key={`${i.id}-${i.selectedSize}-${i.selectedColor}`} className="flex justify-between text-[10px] font-bold uppercase text-gray-400">
                <span>{i.name} {i.selectedColor ? `(${i.selectedColor})` : ''} {i.selectedSize ? `(${i.selectedSize})` : ''} x{i.quantity}</span>
                <span className="text-white">R$ {((i.promoPrice || i.price) * i.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-2xl font-futuristic font-black italic text-white pt-6 border-t border-[#1a1a1a]">
            <span>Total</span>
            <span className="text-[#00f2ff]">R$ {total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Admin Pages ---

const AdminProducts = ({ products, onRefresh }: { products: Product[], onRefresh: () => void }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Product>>({ 
    name: '', 
    description: '',
    price: 0, 
    promoPrice: 0, 
    category: 'Camisetas', 
    hasSizes: true,
    sizes: ['P', 'M', 'G', 'GG'], 
    hasColors: false,
    colors: [],
    images: [''] 
  });
  
  const [newSize, setNewSize] = useState('');
  const [newColor, setNewColor] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, images: [reader.result as string] });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    const payload = { 
      ...form, 
      id: editingId || Math.random().toString(36).substr(2, 9),
      promoPrice: form.promoPrice || null,
      description: form.description || '',
      hasSizes: form.hasSizes ?? true,
      sizes: form.hasSizes ? form.sizes : [],
      hasColors: form.hasColors ?? false,
      colors: form.hasColors ? form.colors : []
    };
    if (editingId) await supabase.from('products').update(payload).eq('id', editingId);
    else await supabase.from('products').insert([payload]);
    setEditingId(null);
    setIsAdding(false);
    onRefresh();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('REMOVER ESTE PRODUTO?')) return;
    await supabase.from('products').delete().eq('id', id);
    onRefresh();
  };

  const addSize = () => {
    if (newSize && !form.sizes?.includes(newSize)) {
      setForm({ ...form, sizes: [...(form.sizes || []), newSize] });
      setNewSize('');
    }
  };

  const addColor = () => {
    if (newColor && !form.colors?.includes(newColor)) {
      setForm({ ...form, colors: [...(form.colors || []), newColor] });
      setNewColor('');
    }
  };

  const removeSize = (s: string) => {
    setForm({ ...form, sizes: form.sizes?.filter(item => item !== s) });
  };

  const removeColor = (c: string) => {
    setForm({ ...form, colors: form.colors?.filter(item => item !== c) });
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-futuristic font-black italic text-white uppercase tracking-tighter">Produtos Ativos</h1>
        <Button onClick={() => { setIsAdding(true); setEditingId(null); setForm({ name: '', description: '', price: 0, promoPrice: 0, category: 'Camisetas', hasSizes: true, sizes: ['P', 'M', 'G', 'GG'], hasColors: false, colors: [], images: [''] }); }} variant="outline" className="flex gap-2">
          <PlusCircle className="w-4 h-4" /> Novo Item
        </Button>
      </div>

      {(isAdding || editingId) && (
        <div className="bg-[#0a0a0a] border border-[#00f2ff]/30 p-8 space-y-6 animate-in slide-in-from-top-4">
          <h2 className="text-white font-futuristic font-black uppercase text-xs tracking-widest">Configuração do Produto</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <input placeholder="NOME DO PRODUTO" className="w-full bg-[#111] border border-[#1a1a1a] p-4 text-white text-xs outline-none focus:border-[#00f2ff] uppercase font-bold" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              <textarea placeholder="DESCRIÇÃO TÉCNICA" className="w-full bg-[#111] border border-[#1a1a1a] p-4 text-white text-xs outline-none focus:border-[#00f2ff] min-h-[120px] uppercase font-medium" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <select 
                    className="w-full bg-[#111] border border-[#1a1a1a] p-4 text-white text-xs outline-none focus:border-[#00f2ff] appearance-none cursor-pointer uppercase font-bold"
                    value={form.category} 
                    onChange={e => setForm({...form, category: e.target.value})}
                  >
                    <option value="Camisetas">Camisetas</option>
                    <option value="Shorts">Shorts</option>
                    <option value="Acessórios">Acessórios</option>
                  </select>
                  <Layers className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
                <div className="flex gap-2">
                  <input type="number" placeholder="PREÇO R$" className="w-1/2 bg-[#111] border border-[#1a1a1a] p-4 text-white text-xs outline-none focus:border-[#00f2ff]" value={form.price} onChange={e => setForm({...form, price: Number(e.target.value)})} />
                  <input type="number" placeholder="OFERTA R$" className="w-1/2 bg-[#111] border border-[#00f2ff]/30 p-4 text-[#00f2ff] text-xs outline-none focus:border-[#00f2ff]" value={form.promoPrice || ''} onChange={e => setForm({...form, promoPrice: Number(e.target.value)})} />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Seção de Cores */}
              <div className="p-4 bg-[#111] border border-[#1a1a1a]">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Palette className="w-4 h-4 text-[#00f2ff]" />
                    <span className="text-[10px] text-white font-black uppercase">Variante de Cores</span>
                  </div>
                  <button 
                    onClick={() => setForm({...form, hasColors: !form.hasColors})}
                    className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest transition-all ${form.hasColors ? 'bg-[#00f2ff] text-black' : 'bg-gray-800 text-gray-500'}`}
                  >
                    {form.hasColors ? 'Ativado' : 'Desativado'}
                  </button>
                </div>
                {form.hasColors && (
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <input 
                        placeholder="NOME DA COR" 
                        className="flex-grow bg-[#050505] border border-[#1a1a1a] p-3 text-white text-[10px] outline-none uppercase" 
                        value={newColor} 
                        onChange={e => setNewColor(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && addColor()}
                      />
                      <button onClick={addColor} className="bg-[#00f2ff] text-black p-3"><Plus className="w-4 h-4" /></button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {form.colors?.map(c => (
                        <div key={c} className="flex items-center gap-2 bg-[#050505] border border-[#00f2ff]/20 px-3 py-2">
                          <span className="text-[9px] font-bold text-white uppercase">{c}</span>
                          <button onClick={() => removeColor(c)} className="text-red-500"><X className="w-3 h-3" /></button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Seção de Tamanhos */}
              <div className="p-4 bg-[#111] border border-[#1a1a1a]">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Type className="w-4 h-4 text-[#00f2ff]" />
                    <span className="text-[10px] text-white font-black uppercase">Grade de Tamanhos</span>
                  </div>
                  <button 
                    onClick={() => setForm({...form, hasSizes: !form.hasSizes})}
                    className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest transition-all ${form.hasSizes ? 'bg-[#00f2ff] text-black' : 'bg-gray-800 text-gray-500'}`}
                  >
                    {form.hasSizes ? 'Ativado' : 'Desativado'}
                  </button>
                </div>
                {form.hasSizes && (
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <input 
                        placeholder="EX: GG, G1, 42" 
                        className="flex-grow bg-[#050505] border border-[#1a1a1a] p-3 text-white text-[10px] outline-none uppercase" 
                        value={newSize} 
                        onChange={e => setNewSize(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && addSize()}
                      />
                      <button onClick={addSize} className="bg-[#00f2ff] text-black p-3"><Plus className="w-4 h-4" /></button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {form.sizes?.map(s => (
                        <div key={s} className="flex items-center gap-2 bg-[#050505] border border-[#00f2ff]/20 px-3 py-2">
                          <span className="text-[9px] font-bold text-white uppercase">{s}</span>
                          <button onClick={() => removeSize(s)} className="text-red-500"><X className="w-3 h-3" /></button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-span-2">
            <label className="block text-gray-500 text-[10px] font-black uppercase mb-2">Imagem Principal</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-full bg-[#111] border-2 border-dashed border-[#1a1a1a] hover:border-[#00f2ff]/50 p-8 flex flex-col items-center justify-center cursor-pointer transition-all"
            >
              {form.images?.[0] ? (
                <img src={form.images[0]} className="h-32 w-auto object-cover mb-4" />
              ) : (
                <ImageIcon className="w-8 h-8 text-gray-700 mb-2" />
              )}
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Clique para buscar mídia</span>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
            </div>
          </div>

          <div className="flex gap-4 pt-6 border-t border-[#1a1a1a]">
            <Button onClick={handleSave} className="px-10">Sincronizar Produto</Button>
            <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="text-gray-500 hover:text-white uppercase text-[10px] font-black">Cancelar</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => (
          <div key={p.id} className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 flex items-center gap-6 group hover:border-[#00f2ff]/30 transition-all relative">
            <img src={Array.isArray(p.images) ? p.images[0] : p.images} className="w-16 h-20 object-cover grayscale group-hover:grayscale-0 transition-all" />
            <div className="flex-grow">
              <h3 className="text-white font-bold uppercase text-[11px] truncate w-40">{p.name}</h3>
              <p className="text-[#00f2ff] font-futuristic text-xs italic">R$ {p.promoPrice || p.price}</p>
              <div className="flex gap-1 mt-2">
                 {p.hasSizes && <span title="Possui Tamanhos" className="text-[8px] border border-gray-700 text-gray-500 px-1 uppercase">Tam</span>}
                 {p.hasColors && <span title="Possui Cores" className="text-[8px] border border-gray-700 text-gray-500 px-1 uppercase">Cor</span>}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={() => { setEditingId(p.id); setForm(p); }} className="p-2 text-gray-500 hover:text-white"><Edit3 className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-500 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- App Entry ---

const App = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
    const saved = localStorage.getItem('iron_cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: pData } = await supabase.from('products').select('*').order('name');
      setProducts(pData && pData.length > 0 ? pData : INITIAL_PRODUCTS);
      const { data: oData } = await supabase.from('orders').select('*').order('createdAt', { ascending: false });
      setOrders(oData || []);
    } catch (e) {
      setProducts(INITIAL_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product: Product, size: string, quantity: number, color?: string) => {
    const existing = cart.find(i => i.id === product.id && i.selectedSize === size && i.selectedColor === color);
    let newCart;
    if (existing) {
      newCart = cart.map(i => (i.id === product.id && i.selectedSize === size && i.selectedColor === color) ? { ...i, quantity: i.quantity + quantity } : i);
    } else {
      newCart = [...cart, { ...product, selectedSize: size, selectedColor: color, quantity }];
    }
    setCart(newCart);
    localStorage.setItem('iron_cart', JSON.stringify(newCart));
    navigate('/cart');
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('iron_cart');
  };

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center">
        <RefreshCw className="w-10 h-10 text-[#00f2ff] animate-spin mb-6" />
        <p className="font-futuristic font-black italic text-white tracking-[0.5em]">CARREGANDO ARSENAL...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<MainLayout cartCount={cart.length}><HomePage products={products} /></MainLayout>} />
      <Route path="/shop" element={<MainLayout cartCount={cart.length}><ShopPage products={products} /></MainLayout>} />
      <Route path="/product/:id" element={<MainLayout cartCount={cart.length}><ProductDetailPage products={products} addToCart={addToCart} /></MainLayout>} />
      <Route path="/cart" element={<MainLayout cartCount={cart.length}><CartPage cart={cart} updateQuantity={(id: any, size: any, color: any, q: any) => { 
        const nc = cart.map(i => (i.id === id && i.selectedSize === size && i.selectedColor === color) ? { ...i, quantity: q } : i); 
        setCart(nc); 
        localStorage.setItem('iron_cart', JSON.stringify(nc)); 
      }} removeFromCart={(id: any, size: any, color: any) => { 
        const nc = cart.filter(i => !(i.id === id && i.selectedSize === size && i.selectedColor === color)) ; 
        setCart(nc); 
        localStorage.setItem('iron_cart', JSON.stringify(nc)); 
      }} /></MainLayout>} />
      <Route path="/checkout" element={<MainLayout cartCount={cart.length}><CheckoutPage cart={cart} clearCart={clearCart} /></MainLayout>} />
      <Route path="/about" element={<MainLayout cartCount={cart.length}><div className="py-40 text-center container mx-auto max-w-2xl px-6"><SectionHeading subtitle="Manifesto">IRON PULSE</SectionHeading><p className="text-gray-500 uppercase font-bold tracking-[0.3em] text-[11px] leading-loose">PRODUTOS DE ELITE. SEM DESCULPAS. SEM LIMITES.</p></div></MainLayout>} />
      
      <Route path="/admin" element={isAdminLoggedIn ? <Navigate to="/admin/dashboard" /> : <AdminLogin onLogin={() => setIsAdminLoggedIn(true)} />} />
      <Route path="/admin/*" element={
        isAdminLoggedIn ? (
          <div className="min-h-screen flex bg-[#050505]">
             <aside className="w-64 border-r border-[#1a1a1a] fixed inset-y-0 bg-[#0a0a0a] p-8 flex flex-col">
                <Link to="/" className="text-xl font-futuristic font-black italic text-white mb-12">IRON<span className="text-[#00f2ff]">PULSE</span></Link>
                <nav className="space-y-6">
                   <Link to="/admin/dashboard" className="flex items-center gap-4 text-gray-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors"><LayoutDashboard className="w-4 h-4" /> Painel Geral</Link>
                   <Link to="/admin/arsenal" className="flex items-center gap-4 text-gray-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors"><Package className="w-4 h-4" /> Gerir Produtos</Link>
                   <Link to="/admin/orders" className="flex items-center gap-4 text-gray-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors"><ShoppingBag className="w-4 h-4" /> Vendas</Link>
                </nav>
                <button onClick={() => { setIsAdminLoggedIn(false); navigate('/'); }} className="mt-auto text-red-500 text-[10px] font-black uppercase flex items-center gap-4"><LogOut className="w-4 h-4" /> Sair do Painel</button>
             </aside>
             <main className="flex-grow ml-64 p-12 overflow-y-auto">
                <Routes>
                   <Route path="dashboard" element={<div className="space-y-12"><h1 className="text-4xl font-futuristic font-black italic text-white uppercase tracking-tighter">Command Center</h1><div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8"><p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">Pedidos Totais</p><p className="text-3xl font-futuristic font-black text-white italic">{orders.length}</p></div><div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8"><p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">Produtos</p><p className="text-3xl font-futuristic font-black text-white italic">{products.length}</p></div></div></div>} />
                   <Route path="arsenal" element={<AdminProducts products={products} onRefresh={fetchData} />} />
                   <Route path="orders" element={<div className="space-y-12"><h1 className="text-4xl font-futuristic font-black italic text-white uppercase tracking-tighter">Vendas</h1><div className="space-y-4">{orders.map((o: any) => (<div key={o.id} className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 flex justify-between items-center"><div className="flex-grow"><p className="text-[#00f2ff] text-[9px] font-black uppercase tracking-widest mb-1">ID: {o.id}</p><h4 className="text-white text-sm font-bold uppercase">{o.customerName}</h4><p className="text-gray-500 text-[8px] font-bold mt-1 uppercase tracking-widest">{new Date(o.createdAt).toLocaleString()}</p></div><div className="text-right"><p className="text-xl font-futuristic font-black text-white italic">R$ {o.total.toFixed(2)}</p></div></div>))}</div></div>} />
                </Routes>
             </main>
          </div>
        ) : <AdminLogin onLogin={() => setIsAdminLoggedIn(true)} />
      } />
    </Routes>
  );
};

// --- Page Components ---

const CartPage = ({ cart, updateQuantity, removeFromCart }: any) => {
  const navigate = useNavigate();
  const total = cart.reduce((acc: number, item: CartItem) => acc + (item.promoPrice || item.price) * item.quantity, 0);

  if (cart.length === 0) return (
    <div className="container mx-auto px-6 py-40 text-center">
      <SectionHeading subtitle="Sua Bag está vazia">Minha Bag</SectionHeading>
      <Button onClick={() => navigate('/shop')}>Selecionar Produtos</Button>
    </div>
  );

  return (
    <div className="container mx-auto px-6 py-20">
      <SectionHeading subtitle="Arsenal de Combate">Minha Bag</SectionHeading>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item: CartItem) => (
            <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 flex items-center gap-6">
               <img src={Array.isArray(item.images) ? item.images[0] : item.images} className="w-20 h-24 object-cover grayscale" />
               <div className="flex-grow">
                  <h3 className="text-white font-futuristic font-bold italic uppercase">{item.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {item.selectedColor && <p className="text-[#00f2ff] text-[8px] font-black uppercase border border-[#00f2ff]/30 px-1">Cor: {item.selectedColor}</p>}
                    {item.selectedSize && <p className="text-gray-500 text-[8px] font-black uppercase border border-gray-800 px-1">Tam: {item.selectedSize}</p>}
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, Math.max(1, item.quantity - 1))} className="text-gray-500"><Minus className="w-4 h-4" /></button>
                  <span className="text-white font-black">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="text-gray-500"><Plus className="w-4 h-4" /></button>
                  <button onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)} className="text-red-500 ml-4"><Trash2 className="w-4 h-4" /></button>
               </div>
            </div>
          ))}
        </div>
        <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-10 h-fit">
           <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-6">Total da Operação</p>
           <p className="text-4xl font-futuristic font-black text-[#00f2ff] italic mb-10">R$ {total.toFixed(2)}</p>
           <Button onClick={() => navigate('/checkout')} className="w-full py-4">Fazer Checkout</Button>
        </div>
      </div>
    </div>
  );
};

const AdminLogin = ({ onLogin }: any) => {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] p-6">
      <form onSubmit={(e) => { e.preventDefault(); if(u==='admin' && p==='admin') onLogin(); }} className="bg-[#0a0a0a] border border-[#1a1a1a] p-12 w-full max-w-sm space-y-6">
        <h2 className="text-white font-futuristic font-black italic text-xl uppercase text-center mb-8">Login Operador</h2>
        <input placeholder="USUÁRIO" className="w-full bg-[#111] border border-[#1a1a1a] px-4 py-3 text-white text-xs font-bold outline-none" value={u} onChange={e => setU(e.target.value)} />
        <input type="password" placeholder="SENHA" className="w-full bg-[#111] border border-[#1a1a1a] px-4 py-3 text-white text-xs font-bold outline-none" value={p} onChange={e => setP(e.target.value)} />
        <Button type="submit" className="w-full py-4">Acessar Terminal</Button>
      </form>
    </div>
  );
};

export default App;
