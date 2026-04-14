import React, { useRef } from 'react';
import Card from '../Cards/Card';
import CardHeader from '../Cards/CardHeader';
import CardBody from '../Cards/CardBody';
import CardFooter from '../Cards/CardFooter';
import { useNavigate } from 'react-router';

const useHoloEffect = () => {
    const cardRef = useRef(null);
    const shineRef = useRef(null);
    
    const handleMouseMove = (e) => {
        if (!cardRef.current || !shineRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const xPct = (e.clientX - rect.left) / rect.width;
        const yPct = (e.clientY - rect.top) / rect.height;
        
        const rotateX = (0.5 - yPct) * 30;
        const rotateY = (xPct - 0.5) * 30;
        
        shineRef.current.style.background = `radial-gradient(
            circle at ${xPct * 100}% ${yPct * 100}%, 
            rgba(255, 255, 255, 0.6) 0%, 
            rgba(255, 255, 255, 0.15) 30%, 
            rgba(255, 255, 255, 0) 60%
        )`;
        
        cardRef.current.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };
    
    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };
    
    return { cardRef, shineRef, handleMouseMove, handleMouseLeave };
};

const PokemonCard = ({ data }) => {
    const redirectTo = useNavigate();
    const { cardRef, shineRef, handleMouseMove, handleMouseLeave } = useHoloEffect();

    const getStat = (n) => data?.stats?.find((i) => i?.stat?.name === n)?.base_stat ?? '-';
    const hp = getStat('hp'), atk = getStat('attack'), def = getStat('defense');
    const types = data?.types?.map((i) => i?.type?.name).filter(Boolean) ?? [];
    const primaryType = data?.types?.find((i) => i?.slot === 1)?.type?.name ?? types[0];

    const typeColors = {
      normal: 'from-stone-400 to-stone-600', fire: 'from-orange-400 to-red-500',
      water: 'from-blue-400 to-blue-600', electric: 'from-yellow-300 to-yellow-500',
      grass: 'from-green-400 to-green-600', ice: 'from-cyan-300 to-cyan-500',
      fighting: 'from-red-600 to-red-800', poison: 'from-violet-500 to-purple-700',
      ground: 'from-amber-500 to-amber-700', flying: 'from-sky-300 to-indigo-400',
      psychic: 'from-pink-400 to-rose-500', bug: 'from-lime-400 to-green-700',
      rock: 'from-yellow-600 to-stone-700', ghost: 'from-indigo-600 to-purple-900',
      dragon: 'from-indigo-400 to-violet-700', dark: 'from-neutral-700 to-neutral-900',
      steel: 'from-slate-400 to-slate-600', fairy: 'from-rose-300 to-pink-500'
    };

    const bgClass = `bg-gradient-to-br ${typeColors[primaryType] ?? 'from-green-400 to-green-600'}`;
    const format = (v) => v?.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const img = data?.sprites?.other?.['official-artwork']?.front_default || data?.sprites?.front_default;

    return (
        <Card
            className="card"
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            cardHeader={(
              <CardHeader>
                <div ref={shineRef} className="card-shine"></div>
                <div className={`flex justify-center items-center w-full ${bgClass} h-28 relative z-0`}>
                  <img className="w-28 h-28 object-contain pokemon-float drop-shadow-2xl z-10 relative" src={img} alt="pokemon" />
                </div>
              </CardHeader>
            )}
            cardBody={(
              <CardBody>
                <section className="mt-6 px-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400 font-mono text-sm">#{data?.id?.toString().padStart(3, '0')}</span>
                    <div className="flex gap-1">
                      {types.map((t) => (
                        <span key={t} className={`text-[10px] uppercase font-bold px-2 py-1 bg-gradient-to-r ${typeColors[t]} text-white rounded-full shadow-sm`}>{format(t)}</span>
                      ))}
                    </div>
                  </div>
                  <h2 className="text-center mb-4 text-2xl font-black text-gray-800 tracking-tight">{format(data?.name)}</h2>
                  <div className="flex rounded-2xl bg-gray-50 border border-gray-100 p-3 justify-around w-full shadow-inner">
                    <div className="flex flex-col items-center"><span className="text-[10px] text-red-500 font-black">HP</span><span className="font-bold">{hp}</span></div>
                    <div className="w-[1px] h-8 bg-gray-200"></div>
                    <div className="flex flex-col items-center"><span className="text-[10px] text-orange-500 font-black">ATK</span><span className="font-bold">{atk}</span></div>
                    <div className="w-[1px] h-8 bg-gray-200"></div>
                    <div className="flex flex-col items-center"><span className="text-[10px] text-blue-500 font-black">DEF</span><span className="font-bold">{def}</span></div>
                  </div>
                </section>
              </CardBody>
            )}
            cardFooter={(
              <CardFooter>
                <section className="flex p-4">
                  <button className={`flex-1 py-3 ${bgClass} text-white font-black uppercase rounded-xl transition-all active:scale-95`} onClick={()=>redirectTo(`/pokemon/${data?.id}`)}>Detalles</button>
                </section>
              </CardFooter>
            )}
          />
    );
}

export default PokemonCard;