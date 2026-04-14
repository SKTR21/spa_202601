import { useParams, useNavigate } from "react-router";
import { usePokemonService } from "../context/Context";

export const Detail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const pokemonServiceInstance = usePokemonService();
    const pokemonData = pokemonServiceInstance.GetPokemonById(id);


    if (!pokemonData) return <div className="p-10 text-center">Cargando datos del Pokémon...</div>;

    const primaryType = pokemonData.types?.[0]?.type?.name || 'normal';

    const typeColors = {
        normal: 'from-stone-400 to-stone-600',
        fire: 'from-orange-400 to-red-500',
        water: 'from-blue-400 to-blue-600',
        electric: 'from-yellow-300 to-yellow-500',
        grass: 'from-green-400 to-green-600',
        ice: 'from-cyan-300 to-cyan-500',
        fighting: 'from-red-600 to-red-800',
        poison: 'from-violet-500 to-purple-700',
        ground: 'from-amber-500 to-amber-700',
        flying: 'from-sky-300 to-indigo-400',
        psychic: 'from-pink-400 to-rose-500',
        bug: 'from-lime-400 to-green-700',
        rock: 'from-yellow-600 to-stone-700',
        ghost: 'from-indigo-600 to-purple-900',
        dragon: 'from-indigo-400 to-violet-700',
        dark: 'from-neutral-700 to-neutral-900',
        steel: 'from-slate-400 to-slate-600',
        fairy: 'from-rose-300 to-pink-500'
    };

    const bgGradient = `bg-gradient-to-b ${typeColors[primaryType] || 'from-gray-400 to-gray-600'}`;

    const playCry = () => {
        const audioUrl = pokemonData.cries?.latest || pokemonData.cries?.legacy;
        if (audioUrl) {
            new Audio(audioUrl).play();
        }
    };

    return (
        <section className="min-h-screen bg-gray-100 pb-10">
            {/* Cabecera con Degradado */}
            <div className={`${bgGradient} h-64 w-full relative flex items-end justify-center`}>
                <button 
                    onClick={() => navigate(-1)}
                    className="absolute top-5 left-5 bg-white/20 hover:bg-white/40 text-white px-4 py-2 rounded-lg backdrop-blur-md transition-all"
                >
                    ← Volver
                </button>
                
                <img 
                    src={pokemonData.sprites?.other?.['official-artwork']?.front_default} 
                    alt={pokemonData.name}
                    className="w-64 h-64 translate-y-20 object-contain drop-shadow-2xl pokemon-float"
                />
            </div>

            {/* Contenido principal */}
            <div className="max-w-4xl mx-auto mt-24 px-6">
                <div className="bg-white rounded-3xl shadow-xl p-8 pt-12">
                    <div className="text-center">
                        <span className="text-gray-400 font-black text-xl">#{id.toString().padStart(3, '0')}</span>
                        <h1 className="text-5xl font-black capitalize text-gray-800 mb-4">{pokemonData.name}</h1>
                        
                        <div className="flex justify-center gap-2 mb-8">
                            {pokemonData.types?.map(t => (
                                <span key={t.type.name} className={`px-4 py-1 rounded-full text-white font-bold uppercase text-sm bg-gradient-to-r ${typeColors[t.type.name]}`}>
                                    {t.type.name}
                                </span>
                            ))}
                        </div>

                        {/* Botón de Grito */}
                        <button 
                            onClick={playCry}
                            className="bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-black transition-colors flex items-center gap-2 mx-auto mb-8 shadow-lg"
                        >
                            🔊 Escuchar Grito
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                        {/* Estadísticas */}
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <h3 className="text-xl font-bold mb-4 text-gray-700">Estadísticas Base</h3>
                            {pokemonData.stats?.map(s => (
                                <div key={s.stat.name} className="mb-3">
                                    <div className="flex justify-between text-sm mb-1 uppercase font-bold text-gray-500">
                                        <span>{s.stat.name.replace('-', ' ')}</span>
                                        <span>{s.base_stat}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full bg-gradient-to-r ${typeColors[primaryType]}`} 
                                            style={{ width: `${(s.base_stat / 200) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Habilidades y Otros */}
                        <div className="space-y-6">
                            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                <h3 className="text-xl font-bold mb-4 text-gray-700">Habilidades</h3>
                                <div className="flex flex-wrap gap-2">
                                    {pokemonData.abilities?.map(a => (
                                        <span key={a.ability.name} className="bg-white border border-gray-200 px-4 py-2 rounded-xl capitalize font-medium shadow-sm">
                                            {a.ability.name.replace('-', ' ')}
                                            {a.is_hidden && <span className="ml-2 text-[10px] text-gray-400">(Oculta)</span>}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex justify-around">
                                <div className="text-center">
                                    <p className="text-gray-400 text-sm font-bold uppercase">Altura</p>
                                    <p className="text-2xl font-black text-gray-800">{pokemonData.height / 10} m</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-gray-400 text-sm font-bold uppercase">Peso</p>
                                    <p className="text-2xl font-black text-gray-800">{pokemonData.weight / 10} kg</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Detail;