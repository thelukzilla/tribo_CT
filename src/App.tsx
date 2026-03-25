/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, Shield, Brain, Users, Swords, Trophy, Clock, MapPin } from 'lucide-react';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function App() {
  return (
    <div className="min-h-screen bg-brand-white font-sans text-brand-black">
      {/* HERO SECTION */}
      <header 
        className="bg-brand-black text-brand-white py-16 px-5 text-center border-b-[5px] border-brand-red relative bg-cover bg-center" 
        style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), url('https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')" }}
      >
        <img 
          src="https://placehold.co/250x250/D90000/FFF?text=TRIBO+FAMILY" 
          alt="Logo Tribo Family Team" 
          className="max-w-[200px] md:max-w-[250px] mx-auto mb-5 rounded-full shadow-[0_0_20px_rgba(217,0,0,0.5)] bg-white" 
        />
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-widest mb-2 text-shadow-md">TRIBO FAMILY TEAM</h1>
        <h2 className="text-xl md:text-3xl font-normal tracking-widest text-brand-red mb-6 uppercase">• FORJANDO CAMPEÕES •</h2>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto font-medium">
          Iniciantes | Avançados<br/>
          Muito mais que uma luta, uma transformação de vida.
        </p>
        <a 
          href="https://api.whatsapp.com/send?phone=5531993530062&text=Ol%C3%A1!%20Gostaria%20de%20marcar%20minha%20aula%20experimental%20na%20Tribo%20Family%20Team!" 
          target="_blank" 
          rel="noreferrer" 
          className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-brand-white font-bold py-4 px-8 rounded-full text-sm md:text-lg uppercase transition-colors shadow-[0_5px_15px_rgba(217,0,0,0.4)]"
        >
          <WhatsAppIcon className="w-6 h-6" /> Marque sua aula experimental
        </a>
      </header>

      {/* BENEFÍCIOS DO MUAY THAI */}
      <section className="py-20 px-5 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-brand-black mb-4 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-brand-red after:mx-auto after:mt-4">O Diferencial no Seu Estilo de Vida</h2>
          <p className="text-lg font-bold max-w-3xl mx-auto">O Muay Thai não é apenas sobre socos e chutes. É sobre forjar o corpo, a mente e o espírito.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-brand-white border-2 border-brand-red p-8 text-center rounded-lg transition-all duration-300 hover:-translate-y-2 hover:bg-brand-red hover:text-brand-white group shadow-lg">
            <Flame className="w-12 h-12 mx-auto text-brand-red mb-4 group-hover:text-brand-white transition-colors" />
            <h3 className="text-xl font-black uppercase mb-3">Condicionamento</h3>
            <p>Queime calorias, defina a musculatura e ganhe resistência física extrema em cada treino.</p>
          </div>
          <div className="bg-brand-white border-2 border-brand-red p-8 text-center rounded-lg transition-all duration-300 hover:-translate-y-2 hover:bg-brand-red hover:text-brand-white group shadow-lg">
            <Shield className="w-12 h-12 mx-auto text-brand-red mb-4 group-hover:text-brand-white transition-colors" />
            <h3 className="text-xl font-black uppercase mb-3">Auto Defesa</h3>
            <p>Aprenda técnicas reais de combate e sinta-se seguro e preparado em qualquer situação.</p>
          </div>
          <div className="bg-brand-white border-2 border-brand-red p-8 text-center rounded-lg transition-all duration-300 hover:-translate-y-2 hover:bg-brand-red hover:text-brand-white group shadow-lg">
            <Brain className="w-12 h-12 mx-auto text-brand-red mb-4 group-hover:text-brand-white transition-colors" />
            <h3 className="text-xl font-black uppercase mb-3">Confiança e Foco</h3>
            <p>Supere seus limites constantemente, alivie o estresse diário e blinde sua mente.</p>
          </div>
          <div className="bg-brand-white border-2 border-brand-red p-8 text-center rounded-lg transition-all duration-300 hover:-translate-y-2 hover:bg-brand-red hover:text-brand-white group shadow-lg">
            <Users className="w-12 h-12 mx-auto text-brand-red mb-4 group-hover:text-brand-white transition-colors" />
            <h3 className="text-xl font-black uppercase mb-3">Espírito e Família</h3>
            <p>Você não treina sozinho. Faça amigos que viram verdadeiros irmãos de tatame.</p>
          </div>
        </div>
      </section>

      {/* COMPARATIVO ACADEMIA VS MUAY THAI */}
      <section className="bg-brand-dark text-brand-white py-20 px-5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-center mb-12 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-brand-red after:mx-auto after:mt-4">Por que o Muay Thai é diferente?</h2>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 p-8 md:p-10 bg-brand-black rounded-lg border-t-[5px] border-brand-red shadow-2xl">
              <h3 className="text-gray-400 text-xl md:text-2xl font-black uppercase mb-4">❌ Academia Tradicional</h3>
              <p className="text-lg leading-relaxed">Na musculação, o treino muitas vezes é solitário e monótono. Repetir os mesmos movimentos nas máquinas facilita a perda de foco, é fácil ficar no celular e mais fácil ainda desistir quando ninguém nota a sua ausência ou cobra o seu desempenho.</p>
            </div>
            <div className="flex-1 p-8 md:p-10 bg-brand-red rounded-lg border-t-[5px] border-brand-white shadow-2xl">
              <h3 className="text-brand-white text-xl md:text-2xl font-black uppercase mb-4">🥊 A Dinâmica do Muay Thai</h3>
              <p className="text-lg leading-relaxed">No CT, a energia é contagiante. O professor acompanha seu rendimento de perto, corrigindo posturas, e cada aula é um desafio novo. <strong>O Muay Thai entrega o condicionamento físico que a academia promete, mas com alta adrenalina, técnica real e uma verdadeira comunidade de apoio.</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* METODOLOGIA */}
      <section className="py-20 px-5 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-brand-black mb-4 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-brand-red after:mx-auto after:mt-4">Nossa Metodologia</h2>
          <p className="text-lg max-w-3xl mx-auto">Aqui nós levamos a sério o objetivo de cada aluno. <strong>Não é só por estética, é para mudar a sua vida.</strong></p>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 bg-brand-white p-8 md:p-10 border-l-[5px] border-brand-red shadow-lg">
            <h3 className="text-brand-red text-2xl font-black uppercase mb-4 flex items-center gap-3"><Swords className="w-8 h-8"/> Para Iniciantes</h3>
            <p className="text-lg leading-relaxed">Se você nunca deu um soco na vida, este é o seu lugar. Focamos em ensinar a base com segurança, paciência e didática. Trabalhamos o emagrecimento, a coordenação motora e introduzimos você na arte marcial no seu próprio ritmo.</p>
          </div>
          <div className="flex-1 bg-brand-white p-8 md:p-10 border-l-[5px] border-brand-red shadow-lg">
            <h3 className="text-brand-red text-2xl font-black uppercase mb-4 flex items-center gap-3"><Trophy className="w-8 h-8"/> Para Competição</h3>
            <p className="text-lg leading-relaxed">Para quem já tem base e quer lutar, forjamos campeões. Treinamento de alto rendimento, sparring tático, preparação física e mental voltados para o ringue. O CT é o lugar onde você vai afiar suas armas para a vitória.</p>
          </div>
        </div>
      </section>

      {/* PROFESSOR */}
      <section className="bg-brand-black text-brand-white py-20 px-5 border-y-[5px] border-brand-red">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-center mb-12 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-brand-red after:mx-auto after:mt-4">O Comandante da Tribo</h2>
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="flex-1 flex justify-center w-full">
              <img 
                src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Professor Diego Menino Maluquinho" 
                loading="lazy"
                className="border-4 border-brand-red shadow-[0_10px_20px_rgba(0,0,0,0.5)] max-h-[500px] w-full object-cover" 
              />
            </div>
            <div className="flex-1 bg-brand-dark p-8 md:p-10 rounded-lg border-l-[5px] border-brand-red w-full">
              <h3 className="text-3xl md:text-4xl font-black uppercase mb-2">Professor Diego</h3>
              <h4 className="text-brand-red text-xl md:text-2xl font-bold mb-6">🥷 "Menino Maluquinho"</h4>
              <p className="text-lg mb-2">⚖️ Categoria: <strong>55/57 kg</strong></p>
              <p className="text-lg mb-6">🥇 <strong>Campeão Mineiro WBC</strong></p>
              <p className="italic text-gray-400 text-lg leading-relaxed">"Com vasta experiência nos ringues, dedico minha vida a repassar o Muay Thai não apenas como luta, mas como filosofia de vida. Venha treinar com quem entende do assunto na prática."</p>
            </div>
          </div>
        </div>
      </section>

      {/* GALERIA DE AÇÃO */}
      <section className="py-20 px-5 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-brand-black mb-4 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-brand-red after:mx-auto after:mt-4">Ação no Ringue</h2>
          <p className="text-lg max-w-3xl mx-auto">A vivência real de combate que levamos para o tatame.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-brand-black p-2 rounded-lg border-2 border-brand-red shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1555597673-b21d5c935865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Ação no Ringue" 
              loading="lazy"
              className="w-full h-auto aspect-video object-cover rounded" 
            />
          </div>
          <div className="bg-brand-black p-2 rounded-lg border-2 border-brand-red shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Ação no Ringue" 
              loading="lazy"
              className="w-full h-auto aspect-video object-cover rounded" 
            />
          </div>
        </div>
      </section>

      {/* HORÁRIOS E PLANOS */}
      <section className="py-20 px-5 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black uppercase text-center mb-12 relative after:content-[''] after:block after:w-20 after:h-1 after:bg-brand-red after:mx-auto after:mt-4">Horários e Planos</h2>
        
        <div className="max-w-4xl mx-auto mb-16 bg-brand-white rounded-lg shadow-xl overflow-hidden border-2 border-brand-red">
          <div className="bg-brand-black text-brand-white py-4 px-6 flex items-center justify-center gap-3">
            <Clock className="w-6 h-6 text-brand-red" />
            <h3 className="text-2xl font-black uppercase">Grade de Horários</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6">
              <h4 className="text-xl font-bold text-brand-red mb-4 uppercase text-center">Segunda, Quarta e Sexta</h4>
              <ul className="space-y-2 text-center text-lg font-medium text-gray-700">
                <li>06:00 – 07:00</li>
                <li>07:00 – 08:00</li>
                <li>08:00 – 09:00</li>
                <li>13:00 – 14:00</li>
                <li>17:00 – 18:00</li>
                <li>18:00 – 19:00</li>
              </ul>
            </div>
            <div className="p-6 bg-gray-50">
              <h4 className="text-xl font-bold text-brand-red mb-4 uppercase text-center">Terça e Quinta</h4>
              <ul className="space-y-2 text-center text-lg font-medium text-gray-700">
                <li>06:00 – 07:00</li>
                <li>07:00 – 08:00</li>
                <li>08:00 – 09:00</li>
                <li>13:00 – 14:00</li>
                <li>17:00 – 18:00</li>
                <li>18:00 – 19:00</li>
                <li className="text-brand-red font-bold">20:00 – 21:00</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 pt-4">
          <div className="bg-brand-dark text-brand-white p-10 rounded-lg text-center w-full max-w-[340px] border-2 border-transparent hover:border-brand-red transition-all duration-300 hover:scale-105 shadow-xl flex flex-col">
            <h3 className="text-2xl font-black uppercase">Plano Prata</h3>
            <div className="text-5xl font-black text-brand-red my-6">R$ 94,99<span className="text-xl text-gray-400 font-normal">/mês</span></div>
            <p className="text-xl mb-8 flex-grow"><strong>Duas aulas</strong> por semana</p>
            <a 
              href="https://api.whatsapp.com/send?phone=5531993530062&text=Gostaria%20de%20assinar%20o%20plano%20de%20DUAS%20AULAS." 
              target="_blank" 
              rel="noreferrer" 
              className="block w-full bg-brand-red hover:bg-brand-red-hover text-brand-white font-bold py-4 px-6 rounded-full uppercase transition-colors"
            >
              Quero este
            </a>
          </div>

          <div className="bg-brand-dark text-brand-white p-10 rounded-lg text-center w-full max-w-[340px] border-2 border-brand-red relative scale-100 md:scale-105 shadow-2xl flex flex-col">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red py-1.5 px-6 rounded-full font-bold tracking-wider text-sm whitespace-nowrap">MAIS ESCOLHIDO</div>
            <h3 className="text-2xl font-black uppercase">Plano Ouro</h3>
            <div className="text-5xl font-black text-brand-red my-6">R$ 119,99<span className="text-xl text-gray-400 font-normal">/mês</span></div>
            <p className="text-xl mb-8 flex-grow"><strong>Três aulas</strong> por semana</p>
            <a 
              href="https://api.whatsapp.com/send?phone=5531993530062&text=Gostaria%20de%20assinar%20o%20plano%20de%20TR%C3%8AS%20AULAS." 
              target="_blank" 
              rel="noreferrer" 
              className="block w-full bg-brand-red hover:bg-brand-red-hover text-brand-white font-bold py-4 px-6 rounded-full uppercase transition-colors"
            >
              Quero este
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-black text-brand-white text-center py-12 px-5 border-t-[5px] border-brand-red">
        <h2 className="text-brand-red text-2xl font-black uppercase mb-6">TRIBO FAMILY TEAM</h2>
        <p className="text-lg mb-3 flex items-center justify-center gap-2"><MapPin className="w-5 h-5 text-brand-red" /> <strong>Localização:</strong> Rua 4, número 54 - Bairro Maria Tereza</p>
        <p className="text-lg mb-8 flex items-center justify-center gap-2"><WhatsAppIcon className="w-5 h-5 text-brand-red" /> <strong>WhatsApp:</strong> (31) 99353-0062</p>
        <p className="text-sm text-gray-500">© 2026 Tribo Family Team Muay Thai. Todos os direitos reservados.</p>
      </footer>

      {/* Botão Flutuante do WhatsApp */}
      <a 
        href="https://api.whatsapp.com/send?phone=5531993530062&text=Ol%C3%A1!%20Gostaria%20de%20marcar%20minha%20aula%20experimental%20na%20Tribo%20Family%20Team!" 
        target="_blank" 
        rel="noreferrer" 
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25d366] text-white rounded-full flex items-center justify-center shadow-[2px_2px_10px_rgba(0,0,0,0.3)] z-50 hover:bg-[#20b858] hover:scale-110 transition-all duration-300"
      >
        <WhatsAppIcon className="w-8 h-8" />
      </a>
    </div>
  );
}
