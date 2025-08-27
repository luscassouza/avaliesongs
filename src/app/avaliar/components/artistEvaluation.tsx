'use client';

import { useEffect, useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import DialogLogout from './dialog-logout';
import DialogLimite from './DialogLimite';
import { useAuth } from '@/hooks/useAuth';

interface Song{
    artist: string,
    songId: string
}

export default function ArtistEvaluation() {
    const songs = [
        {songId: "3TnSAp3TfGMYptOqv234uK",
         artist: "MC Tuto"
        },
        {
            songId: "0GsvMQftDrIOszte4jP5XK",
            artist: "MC Ig"
        },
        {
            songId: "3Sa2gVQioE31DcG4nKNDqD",
            artist: "Matuê"
        },
        {
            songId: "42XLOKRo2bv2Ne9lTOGSQA",
            artist: "WIU"
        },
        {
            songId: "5ROyrHNiEx9DeZ5SONjVbM",
            artist: "MC Kevin"
        },
        {
            songId: "5zSiXA70xM4kuSt6qim6jl",
            artist: "Pablo Vitar"
        },
        {
            songId: "6jFCFrcstrdTP2XPkBfV1F",
            artist: "Anitta"
        },
        {
            songId: "08adMS3hYWRQlYmUwGI5rB",
            artist: "Filipe Ret"
        },
        {
            songId: "6b7bKdjQVs3Dzeqoz2s7uN",
            artist: "Orochi"
        },
        {
            songId: "39xOREhViooEYFpmnKTdrl",
            artist: "Veigh"
        }
        
    ] as Song[]
    const [rating, setRating] = useState(50);
    const [recommendation, setRecommendation] = useState<string>("");
    const [ageGroup, setAgeGroup] = useState<string>("");
    const [priceUpdated, setPriceUpdate] = useState<number>(0);
    const [song, setSong] = useState(0);
    const router = useRouter();
    const [showToast, setShowToast] = useState(false);
    const toastValue = 25;
    const [openLimite, setOpenLimite] = useState(false);
    const { user, signOut } = useAuth()
    
    useEffect(() => {
        const lastSong = localStorage.getItem("lastSong");
        const moneyAcumulate = localStorage.getItem("money");
        if (lastSong) setSong(Number(lastSong));
        if (moneyAcumulate) setPriceUpdate(Number(moneyAcumulate));
    }, []);

    function avaliar() {
        {/*caso ainda tenha musicas pra avaliar */}
        if (Number(song) < songs.length-1) {
            localStorage.setItem("lastSong", `${song +1}`  )
            setSong(song + 1)
            localStorage.setItem("money", `${priceUpdated + 25}`)
            setPriceUpdate(priceUpdated +25)
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2000);
        } else {
            setOpenLimite(true);
        }
    }

    function handleLogout() {
        signOut()
    }

    // Verificar se o usuário está autenticado
    if (!user) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white">Redirecionando...</div>
            </div>
        )
    }

    return (
        <div className="bg-black text-white p-6 rounded-lg max-w-md mx-auto relative">
            {/* Dialog de Limite Diário */}
            <DialogLimite open={openLimite} onClose={() => setOpenLimite(false)} />
            {/* Toast de recebimento */}
            {showToast && (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <div className="bg-[#1ED760] rounded-xl p-8 flex flex-col items-center shadow-lg animate-fade-in">
                        {/* Moedas SVG */}
                        <div className="mb-2 flex flex-col items-center">
                            <Image src="/coins.png" width={80} height={80} alt=""/>
                        </div>
                        <span className="text-white font-bold text-md mb-1">
                            <span className="text-black">Parabéns!</span> Você recebeu:
                        </span>
                        <span className="text-black text-3xl font-bold">R$ {toastValue.toFixed(2).replace('.', ',')}</span>
                    </div>
                </div>
            )}
            {/* Header with Spotify logo and price */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center">
                    <svg className="w-8 h-8 text-[#1DB954]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                    <span className="text-[#1DB954] text-2xl font-bold ml-2">Spotify</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="text-sm text-gray-400">
                        {user.email}
                    </div>
                    <div className="flex items-center gap-2 bg-zinc-800 px-4 py-2 rounded-full">
                        <span className="text-white font-medium">
                            {priceUpdated.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                    </div>
                    <DialogLogout handleLogout={handleLogout}/>
                </div>

            </div>

            {/* Evaluation prompt */}
            <div className="text-[#1DB954] text-xl mb-4">
                Avalie o artista abaixo e ganhe por isso
            </div>

            {/* Song player card */}
            <iframe
                className="rounded-md"
                src={`https://open.spotify.com/embed/track/${songs[song].songId}?utm_source=generator`}
                width="100%"
                height="200px"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy">
            </iframe>

            {/* Rating slider */}
            <div className="mb-6">
                <p className="text-center mb-4">
                    De bom a ruim, qual nota você daria para as músicas do {songs[song].artist}?
                </p>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={rating}
                    onChange={(e) => setRating(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#1DB954]"
                />
                <div className="flex justify-between mt-2">
                    <span>Ruim</span>
                    <span>Normal</span>
                    <span>Bom</span>
                </div>
            </div>

            {/* Recommendation buttons */}
            <div className="mb-6">
                <p className="text-center mb-4">
                    Recomendaria o cantor {songs[song].artist} para seus amigos e familiares?
                </p>
                <ToggleGroup
                    type="single"
                    value={recommendation}
                    onValueChange={setRecommendation}
                    className="grid grid-cols-2 gap-4"
                >
                    <ToggleGroupItem
                        value="no"
                        className="bg-zinc-700 text-white py-3 rounded-full hover:bg-zinc-600 data-[state=on]:bg-[#1DB954] data-[state=on]:text-white"
                    >
                        👎
                    </ToggleGroupItem>
                    <ToggleGroupItem
                        value="yes"
                        className="bg-zinc-700 text-white py-3 rounded-full hover:bg-zinc-600 data-[state=on]:bg-[#1DB954] data-[state=on]:text-white"
                    >
                        👍
                    </ToggleGroupItem>
                </ToggleGroup>
            </div>

            {/* Age group selection */}
            <div className="mb-6">
                <p className="text-center mb-4">
                    Qual faixa etária você acha que mais escuta o cantor {songs[song].artist}?
                </p>
                <ToggleGroup
                    type="single"
                    value={ageGroup}
                    onValueChange={setAgeGroup}
                    className="grid grid-cols-2 gap-4"
                >
                    <ToggleGroupItem
                        value="under18"
                        className="bg-zinc-700 text-white py-3 rounded-full hover:bg-zinc-600 data-[state=on]:bg-[#1DB954] data-[state=on]:text-white"
                    >
                        -18 anos
                    </ToggleGroupItem>
                    <ToggleGroupItem
                        value="over18"
                        className="bg-zinc-700 text-white py-3 rounded-full hover:bg-zinc-600 data-[state=on]:bg-[#1DB954] data-[state=on]:text-white"
                    >
                        +18 anos
                    </ToggleGroupItem>
                </ToggleGroup>
            </div>

            {/* Submit button */}
            <button onClick={() => avaliar()} className="w-full bg-[#1DB954] text-white py-4 rounded-full font-medium hover:bg-[#1ed760] flex items-center justify-center gap-2">
                Enviar respostas
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </button>
        </div>
    );
}