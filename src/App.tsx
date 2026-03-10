/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  RotateCw, 
  Triangle, 
  Maximize2, 
  Droplets, 
  HandMetal, 
  Zap, 
  Truck, 
  FileText, 
  Star, 
  ShieldCheck, 
  ArrowRight,
  ChevronRight,
  Package,
  Settings,
  RefreshCw,
  Clock,
  Home,
  Layers,
  X,
  MessageCircle,
  Mail,
  Users
} from 'lucide-react';
import { motion } from 'motion/react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

export default function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  
  const links = {
    one: "https://app.coinzz.com.br/checkout/1-unidade-metgh-0",
    two: "https://app.coinzz.com.br/checkout/2-unidade-qhs4f-0",
    three: "https://app.coinzz.com.br/checkout/3-unidade-mzqij-0"
  };

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  const scrollToCTA = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pt-10">
      {/* Scrolling Announcement Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-emerald-500 text-white py-2 overflow-hidden animate-flash-bg">
        <div className="whitespace-nowrap inline-block animate-marquee">
          <span className="mx-4 font-black uppercase tracking-widest text-sm">
            PAGAMENTO É SÓ NA ENTREGA! PAGAMENTO É SÓ NA ENTREGA! PAGAMENTO É SÓ NA ENTREGA! PAGAMENTO É SÓ NA ENTREGA! PAGAMENTO É SÓ NA ENTREGA!
          </span>
        </div>
      </div>

      {/* Header/Nav */}
      <header className="fixed top-10 left-0 right-0 z-50 glass border-b border-slate-100">
        <div className="container-custom py-4 flex justify-between items-center px-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center text-white">
              <RotateCw size={24} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-brand-dark">Esfregão Mágico 360</span>
          </div>
          <button 
            onClick={openPopup}
            className="hidden md:block bg-brand-blue hover:bg-brand-dark text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-brand-blue/20 animate-flash"
          >
            Comprar Agora
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-b from-brand-light to-white">
        <div className="container-custom relative z-10 grid md:grid-cols-2 gap-12 items-center px-6">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <Zap size={16} />
              <span>A REVOLUÇÃO DA LIMPEZA</span>
            </div>
            <div className="flex items-center gap-2 mb-4 text-emerald-600 font-bold text-sm">
              <Users size={18} />
              <span>+10 MIL UNIDADES VENDIDAS EM TODO O BRASIL</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-brand-dark leading-[1.1] mb-6">
              Esfregão Mágico 360° – A Revolução da Limpeza da Sua Casa
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Reduza pela metade o tempo da faxina com o <span className="font-bold text-brand-blue">Esfregão Mágico 360°</span>, capaz de limpar pisos, paredes, vidros, janelas e até tetos com facilidade.
            </p>
            
            <ul className="space-y-3 mb-10">
              {[
                "Cabeça triangular que alcança todos os cantos",
                "Rotação completa de 360°",
                "Limpeza úmida e seca",
                "Cabo ajustável até 1,30m",
                "Microfibra super absorvente",
                "Substitui rodo, pano de chão e balde"
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex items-center gap-3 text-slate-700 font-medium"
                >
                  <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                  {item}
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <button 
                onClick={openPopup}
                className="w-full sm:w-auto bg-brand-blue hover:bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-brand-blue/30 flex items-center justify-center gap-2 group animate-flash"
              >
                QUERO MEU ESFREGÃO MÁGICO AGORA
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 items-center opacity-70">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <Truck size={16} /> Envio Imediato
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <FileText size={16} /> Nota Fiscal
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <Star size={16} className="text-amber-500" /> 5 Estrelas
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={16} /> Garantia
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600">
                <Users size={16} /> +10k Vendidos
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-brand-blue/10 rounded-full blur-3xl animate-pulse"></div>
            <img 
              src="https://drive.google.com/thumbnail?id=15D8Ve3m5z0rhhQU6HWNt6z5Bmy6nKrqG&sz=w1000" 
              alt="Esfregão Mágico 360 - Produto Principal" 
              className="relative z-10 w-full h-auto rounded-3xl shadow-2xl border-4 border-white"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 z-20 glass p-6 rounded-2xl shadow-xl hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500">ECONOMIZE</p>
                  <p className="text-xl font-black text-brand-dark">50% DO TEMPO</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom text-center max-w-3xl">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
              Cansado de perder horas limpando a casa?
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              A limpeza tradicional exige esforço, tempo e muitas ferramentas: rodo, pano de chão, balde, escada para alcançar cantos altos… e mesmo assim alguns lugares continuam sujos.
            </p>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              Cantinhos, rodapés, tetos e janelas são difíceis de limpar com ferramentas comuns. Mas agora existe uma solução inteligente.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Cantos', 'Rodapés', 'Tetos', 'Janelas'].map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                  <p className="font-bold text-brand-blue">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp} className="order-2 md:order-1">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-slate-100">
              <iframe
                src="https://drive.google.com/file/d/1ptUvfyLJkleYa5NLPZOm3ipw0_ITvS6v/preview"
                className="w-full h-full"
                allow="autoplay"
                title="Demonstração Esfregão Mágico 360"
              ></iframe>
            </div>
          </motion.div>
          <motion.div {...fadeInUp} className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
              Conheça o Esfregão Mágico 360°
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              O <span className="font-bold">Esfregão Mágico 360°</span> foi projetado para tornar a limpeza <span className="text-brand-blue font-bold">mais rápida, eficiente e muito mais prática</span>.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Seu design triangular inovador permite alcançar <span className="font-bold">todos os cantos</span>, enquanto a rotação de <span className="font-bold">360 graus</span> garante limpeza profunda sem esforço.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Home size={20} />, label: "Pisos" },
                { icon: <Maximize2 size={20} />, label: "Vidros" },
                { icon: <Layers size={20} />, label: "Paredes" },
                { icon: <Droplets size={20} />, label: "Banheiros" },
                { icon: <Settings size={20} />, label: "Móveis" },
                { icon: <Triangle size={20} />, label: "Tetos" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-brand-light rounded-lg text-brand-dark font-semibold">
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-brand-dark text-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher o Esfregão Mágico 360?</h2>
            <p className="text-blue-200">Tecnologia e design a serviço da sua praticidade.</p>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { 
                icon: <RotateCw size={32} />, 
                title: "Rotação 360°", 
                desc: "Limpa qualquer ângulo sem esforço." 
              },
              { 
                icon: <Triangle size={32} />, 
                title: "Design Triangular", 
                desc: "Alcança cantos onde outros esfregões não chegam." 
              },
              { 
                icon: <Maximize2 size={32} />, 
                title: "Cabo Ajustável 1,30m", 
                desc: "Limpeza sem escadas ou esforço excessivo." 
              },
              { 
                icon: <Droplets size={32} />, 
                title: "Microfibra Absorvente", 
                desc: "Remove sujeira, poeira e gordura com facilidade." 
              },
              { 
                icon: <RefreshCw size={32} />, 
                title: "Torção Inteligente", 
                desc: "Espreme o pano sem sujar as mãos." 
              },
              { 
                icon: <Zap size={32} />, 
                title: "Seca e Molhada", 
                desc: "Perfeito para qualquer tipo de superfície." 
              }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/20 transition-colors"
              >
                <div className="text-brand-blue mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-blue-100/70">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Como Usar</h2>
            <p className="text-slate-600">Simples, rápido e intuitivo.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Montagem", desc: "Monte os três cabos de metal encaixando as conexões amarelas." },
              { step: "02", title: "Conexão", desc: "Conecte o esfregão triangular ao cabo." },
              { step: "03", title: "Torção", desc: "Use a alça com catraca para torcer o pano com facilidade." },
              { step: "04", title: "Pronto!", desc: "Sua casa limpa em minutos." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl font-black text-brand-blue/10 absolute -top-4 -left-2">{step.step}</div>
                <div className="relative z-10 pt-8">
                  <h3 className="text-xl font-bold text-brand-dark mb-2">{step.title}</h3>
                  <p className="text-slate-600">{step.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 translate-y-[-50%] text-brand-blue/20">
                    <ChevronRight size={32} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Refill Section */}
      <section className="section-padding bg-brand-light">
        <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">Troca de Refil Descomplicada</h2>
            <p className="text-lg text-slate-600 mb-8">
              O refil de microfibra pode ser removido facilmente pelas três pontas do esfregão triangular.
            </p>
            <ol className="space-y-4">
              {[
                "Desencaixar as três pontas",
                "Remover o encaixe central inferior",
                "Colocar o novo refil",
                "Reencaixar as peças"
              ].map((step, i) => (
                <li key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
                  <span className="w-8 h-8 bg-brand-blue text-white rounded-full flex items-center justify-center font-bold shrink-0">{i + 1}</span>
                  <span className="font-medium text-slate-700">{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>
          <motion.div {...fadeInUp} className="relative">
            <img 
              src="https://drive.google.com/thumbnail?id=1LuzF9LTGTTYpos4jJCct4ZreWW8Yuduv&sz=w1000" 
              alt="Processo de troca de refil do Esfregão Mágico 360" 
              className="rounded-3xl shadow-xl w-full h-auto object-cover aspect-[4/3]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Specifications & What's in the box */}
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-16">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-8 flex items-center gap-3">
              <Settings className="text-brand-blue" /> Especificações Técnicas
            </h2>
            <div className="space-y-4">
              {[
                { label: "Material", value: "Microfibra + PP + Aço Inoxidável" },
                { label: "Altura Ajustável", value: "Até 130 cm" },
                { label: "Tamanho do Pano", value: "27 cm" },
                { label: "Sistema Giratório", value: "360°" },
                { label: "Uso", value: "Limpeza seca e úmida" },
                { label: "Cores", value: "Azul ou Branco (conforme estoque)" }
              ].map((spec, i) => (
                <div key={i} className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">{spec.label}</span>
                  <span className="text-brand-dark font-bold">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeInUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-8 flex items-center gap-3">
              <Package className="text-brand-blue" /> O Que Você Recebe
            </h2>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <ul className="space-y-6">
                {[
                  "1 Esfregão Mágico 360",
                  "1 Refil de microfibra (já instalado no esfregão)",
                  "Cabo ajustável em aço inox"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-blue">
                      <CheckCircle2 size={24} />
                    </div>
                    <span className="text-lg font-bold text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Garanties */}
      <section className="py-12 bg-emerald-50 border-y border-emerald-100">
        <div className="container-custom px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Truck />, label: "Envio imediato" },
              { icon: <FileText />, label: "Com nota fiscal" },
              { icon: <ShieldCheck />, label: "Garantia total" },
              { icon: <Star />, label: "Atendimento 5 estrelas" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <div className="text-emerald-600">{item.icon}</div>
                <span className="text-sm font-bold text-emerald-800 uppercase tracking-tight">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="pricing" className="section-padding bg-brand-blue text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[120px]"></div>
        </div>
        
        <div className="container-custom relative z-10 text-center max-w-6xl">
          <motion.div {...fadeInUp}>
            <h2 className="text-4xl md:text-6xl font-black mb-8">Escolha a Melhor Oferta para Você</h2>
            <p className="text-xl text-blue-100 mb-12 leading-relaxed">
              Aproveite nossos kits promocionais e garanta a limpeza completa da sua casa com o <span className="font-bold text-white">Esfregão Mágico 360°</span>.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 items-end">
              {/* Oferta 1 */}
              <div className="bg-white text-brand-dark p-8 rounded-[2rem] shadow-xl flex flex-col h-full">
                <p className="text-slate-500 font-bold uppercase tracking-widest mb-4">1 UNIDADE</p>
                <div className="mb-8">
                  <span className="text-xl font-bold text-slate-400 line-through block">R$ 147,00</span>
                  <span className="text-4xl font-black text-brand-blue">R$ 79,90</span>
                </div>
                <ul className="text-left space-y-3 mb-8 flex-grow">
                  <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-emerald-500" /> 1 Esfregão Mágico 360</li>
                  <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-emerald-500" /> Pagamento na Entrega</li>
                </ul>
                <a 
                  href={links.one}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-brand-blue hover:bg-brand-dark text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg animate-flash flex items-center justify-center gap-2"
                >
                  AGENDE SUA ENTREGA
                </a>
              </div>

              {/* Oferta 2 - Destaque */}
              <div className="bg-white text-brand-dark p-8 rounded-[2.5rem] shadow-2xl flex flex-col h-full border-4 border-emerald-400 relative scale-105 z-20">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-6 py-1 rounded-full text-sm font-black tracking-widest">
                  MAIS VENDIDO
                </div>
                <p className="text-slate-500 font-bold uppercase tracking-widest mb-4">2 UNIDADES</p>
                <div className="mb-8">
                  <span className="text-xl font-bold text-slate-400 line-through block">R$ 294,00</span>
                  <span className="text-5xl font-black text-brand-blue">R$ 129,90</span>
                  <p className="text-emerald-600 font-bold text-sm mt-1">ECONOMIA DE R$ 164,10</p>
                </div>
                <ul className="text-left space-y-3 mb-8 flex-grow">
                  <li className="flex items-center gap-2 text-sm font-bold"><CheckCircle2 size={16} className="text-emerald-500" /> 2 Esfregões Mágicos 360</li>
                  <li className="flex items-center gap-2 text-sm font-bold"><CheckCircle2 size={16} className="text-emerald-500" /> Pagamento na Entrega</li>
                </ul>
                <a 
                  href={links.two}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-5 rounded-xl font-black text-xl transition-all shadow-xl animate-flash flex items-center justify-center gap-2"
                >
                  AGENDE SUA ENTREGA
                </a>
              </div>

              {/* Oferta 3 */}
              <div className="bg-white text-brand-dark p-8 rounded-[2rem] shadow-xl flex flex-col h-full">
                <p className="text-slate-500 font-bold uppercase tracking-widest mb-4">3 UNIDADES</p>
                <div className="mb-8">
                  <span className="text-xl font-bold text-slate-400 line-through block">R$ 441,00</span>
                  <span className="text-4xl font-black text-brand-blue">R$ 179,90</span>
                </div>
                <ul className="text-left space-y-3 mb-8 flex-grow">
                  <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-emerald-500" /> 3 Esfregões Mágicos 360</li>
                  <li className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-emerald-500" /> Pagamento na Entrega</li>
                </ul>
                <a 
                  href={links.three}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-brand-blue hover:bg-brand-dark text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg animate-flash flex items-center justify-center gap-2"
                >
                  AGENDE SUA ENTREGA
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-400 text-center px-6">
        <div className="container-custom">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white">
              <RotateCw size={18} />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">Esfregão Mágico 360</span>
          </div>
          <p className="text-sm mb-2">© 2026 Esfregão Mágico 360 - Todos os direitos reservados.</p>
          <p className="text-sm mb-4 font-bold text-slate-300">Este site pertence a Pague ao Chegar</p>
          
          <div className="flex flex-col items-center gap-3 mb-8">
            <a 
              href="https://wa.me/5511941340271" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white hover:text-[#25D366] transition-colors font-bold"
            >
              <MessageCircle size={20} fill="currentColor" className="text-[#25D366]" />
              (11) 94134-0271
            </a>
            <a 
              href="mailto:esfregaomagico360@pagueaochegar.com" 
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
            >
              <Mail size={18} />
              esfregaomagico360@pagueaochegar.com
            </a>
          </div>

          <div className="flex justify-center mb-8">
            <img 
              src="https://drive.google.com/thumbnail?id=1dPnA6-rA2WNZj_nwBmH30UDGWjcjl33g&sz=w1000" 
              alt="Pague ao Chegar" 
              className="h-24 md:h-32 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex justify-center gap-6 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="https://wa.link/hw9sw0" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Suporte</a>
          </div>
        </div>
      </footer>

      {/* Pricing Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
            onClick={closePopup}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative z-10 bg-brand-light w-full max-w-5xl rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <button 
              onClick={closePopup}
              className="absolute top-6 right-6 p-2 bg-white rounded-full shadow-md text-slate-400 hover:text-brand-dark transition-colors z-20"
            >
              <X size={24} />
            </button>
            
            <div className="p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-4">Escolha sua Oferta</h2>
                <p className="text-slate-600">Selecione o kit ideal e agende sua entrega agora mesmo.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 items-end">
                {/* Oferta 1 */}
                <div className="bg-white text-brand-dark p-6 rounded-3xl shadow-lg flex flex-col h-full border border-slate-100">
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">1 UNIDADE</p>
                  <div className="mb-6">
                    <span className="text-lg font-bold text-slate-300 line-through block">R$ 147,00</span>
                    <span className="text-3xl font-black text-brand-blue">R$ 79,90</span>
                  </div>
                  <ul className="text-left space-y-2 mb-6 flex-grow text-sm">
                    <li className="flex items-center gap-2 font-medium"><CheckCircle2 size={14} className="text-emerald-500" /> 1 Esfregão Mágico 360</li>
                    <li className="flex items-center gap-2 font-medium"><CheckCircle2 size={14} className="text-emerald-500" /> Pagamento na Entrega</li>
                  </ul>
                  <a 
                    href={links.one}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-brand-blue hover:bg-brand-dark text-white py-3 rounded-xl font-black text-base transition-all shadow-md animate-flash flex items-center justify-center gap-2"
                  >
                    AGENDAR
                  </a>
                </div>

                {/* Oferta 2 - Destaque */}
                <div className="bg-white text-brand-dark p-8 rounded-[2rem] shadow-xl flex flex-col h-full border-4 border-emerald-400 relative z-20">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-[10px] font-black tracking-widest">
                    MAIS VENDIDO
                  </div>
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">2 UNIDADES</p>
                  <div className="mb-6">
                    <span className="text-lg font-bold text-slate-300 line-through block">R$ 294,00</span>
                    <span className="text-4xl font-black text-brand-blue">R$ 129,90</span>
                  </div>
                  <ul className="text-left space-y-2 mb-6 flex-grow text-sm">
                    <li className="flex items-center gap-2 font-bold"><CheckCircle2 size={14} className="text-emerald-500" /> 2 Esfregões Mágicos 360</li>
                    <li className="flex items-center gap-2 font-bold"><CheckCircle2 size={14} className="text-emerald-500" /> Pagamento na Entrega</li>
                  </ul>
                  <a 
                    href={links.two}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg animate-flash flex items-center justify-center gap-2"
                  >
                    AGENDAR AGORA
                  </a>
                </div>

                {/* Oferta 3 */}
                <div className="bg-white text-brand-dark p-6 rounded-3xl shadow-lg flex flex-col h-full border border-slate-100">
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">3 UNIDADES</p>
                  <div className="mb-6">
                    <span className="text-lg font-bold text-slate-300 line-through block">R$ 441,00</span>
                    <span className="text-3xl font-black text-brand-blue">R$ 179,90</span>
                  </div>
                  <ul className="text-left space-y-2 mb-6 flex-grow text-sm">
                    <li className="flex items-center gap-2 font-medium"><CheckCircle2 size={14} className="text-emerald-500" /> 3 Esfregões Mágicos 360</li>
                    <li className="flex items-center gap-2 font-medium"><CheckCircle2 size={14} className="text-emerald-500" /> Pagamento na Entrega</li>
                  </ul>
                  <a 
                    href={links.three}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-brand-blue hover:bg-brand-dark text-white py-3 rounded-xl font-black text-base transition-all shadow-md animate-flash flex items-center justify-center gap-2"
                  >
                    AGENDAR
                  </a>
                </div>
              </div>
              
              <div className="mt-10 flex justify-center gap-4 opacity-50">
                <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6" />
                <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" className="h-6" />
                <img src="https://img.icons8.com/color/48/pix.png" alt="Pix" className="h-6" />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* WhatsApp Fixed Button */}
      <div className="fixed bottom-6 right-6 z-[70] flex flex-col items-center gap-2">
        <a 
          href="https://wa.link/hw9sw0" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce-slow flex items-center justify-center"
        >
          <MessageCircle size={32} fill="currentColor" />
        </a>
        <span className="bg-white/90 backdrop-blur-sm text-brand-dark text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md border border-slate-100">
          fale com o consultor
        </span>
      </div>
    </div>
  );
}
