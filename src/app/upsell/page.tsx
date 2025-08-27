'use client'
import { createClient } from "@supabase/supabase-js";
import Image from "next/image";
import Link from "next/link";

import { useState } from "react";

interface PixResponse {
    qr_code: string;
    qr_code_base64: string;
    id: string;
}

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Sacar() {
    const [pix, setPix] = useState<PixResponse | null>(null);
    const [copied, setCopied] = useState(false);



    const getPix = async () => {
        var myHeaders = new Headers();
        myHeaders.append("Authorization", "Bearer " + process.env.NEXT_PUBLIC_PUSHINPAY_API_KEY);
        myHeaders.append("Accept", "application/json");
        myHeaders.append("Content-Type", "application/json");

        var raw = JSON.stringify({
            "value": 1990,
            "webhook_url": "",
            "split_rules": []
        });

        const requestOptions = {
            method: 'POST',
            headers: myHeaders,
            body: raw,
            redirect: 'follow'
        } as RequestInit;

        const response = await fetch("https://api.pushinpay.com.br/api/pix/cashIn", requestOptions);
        const data = await response.json();
        setPix(data);

        await supabase
            .from("payments")
            .insert({
                external_id: data.id,
                status: "pending",
                user_id: (await supabase.auth.getUser()).data.user?.id,
            });


    }

    const copyPixCode = async () => {
        if (pix?.qr_code) {
            try {
                await navigator.clipboard.writeText(pix.qr_code);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            } catch (err) {
                console.error('Erro ao copiar:', err);
            }
        }
    };






    return (
        <div className="min-h-screen bg-black w-full flex flex-col items-center p-6">
            <div className="w-full flex flex-col items-center max-w-md">
                {/* Spotify Logo */}
                <div className="w-full mb-8">
                    <Image
                        className="mx-auto"
                        height={80}
                        width={80}
                        alt="spotify logo"
                        src={"/gratis-png-spotify-logo-streaming-de-musica-multimedia-spotify-logo-thumbnail-removebg-preview.png"}
                    />
                </div>

                {pix ? (
                    <div className="w-full flex flex-col items-center space-y-6">
                        {/* Título */}
                        <h1 className="text-[#1DB954] text-2xl font-bold text-center mb-4">
                            Escaneie o QR Code para Pagar
                        </h1>
                        <p className="text-gray-300 text-center">
                            ao pagar você recebe a taxa junto do valor ganho nas avaliações
                        </p>
                        {/* QR Code com borda verde arredondada */}
                        <div className="bg-white p-4 rounded-2xl border-4 border-[#1DB954] shadow-lg">
                            <img
                                src={pix.qr_code_base64}
                                alt="QR Code PIX"
                                className="w-64 h-64 object-contain"
                            />
                        </div>

                        {/* Código PIX */}
                        <div className="w-full bg-zinc-900 rounded-xl p-4">
                            <p className="text-white text-sm mb-2 font-semibold">Código PIX:</p>
                            <div className="bg-zinc-800 rounded-lg p-3 mb-3">
                                <p className="text-white text-xs break-all font-mono">
                                    {pix.qr_code}
                                </p>
                            </div>

                            {/* Botão Copiar */}
                            <button
                                onClick={copyPixCode}
                                className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${copied
                                        ? 'bg-green-600 text-white'
                                        : 'bg-[#1DB954] text-white hover:bg-[#1ed760]'
                                    }`}
                            >
                                {copied ? '✓ Código Copiado!' : '📋 Copiar Código PIX'}
                            </button>
                        </div>

                        {/* Informações do pagamento */}
                        <div className="w-full bg-zinc-900 rounded-xl p-4">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-white">Valor:</span>
                                <span className="text-[#1DB954] font-bold text-lg">R$ 19,90</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-white">Status:</span>
                                <span className='font-semibold text-yellow-500'>
                                   Aguardando Pagamento
                                </span>
                            </div>
                        </div>

                        {/* Botão Confirmar Pagamento */}
                    
                            <button
                               
                                className="w-full bg-green-600 text-white font-bold py-4 px-4 rounded-full hover:bg-green-700 transition-colors"
                            >
                                ✓ Confirmar Pagamento
                            </button>
                  


                    </div>
                ) : (
                    <>
                        <h1 className="text-[#1DB954] text-2xl font-bold text-center mb-8">
                            Ative seu Cadastro para Receber o PIX
                        </h1>

                        {/* Step 1 Card */}
                        <div className="bg-zinc-900 rounded-xl p-6 mb-4">
                            <div className="bg-[#1DB954] text-white text-sm font-bold px-3 py-1 rounded-md inline-block mb-4">
                                1º Passo
                            </div>
                            <p className="text-white mb-2">
                                Para <span className="text-[#1DB954]">cadastrar sua chave Pix</span>, é preciso fazer o pagamento da taxa{' '}
                                <span className="text-[#1DB954] uppercase">Taxa de Cadastro Spotify</span> no valor de R$ 19.90.
                            </p>
                            <p className="text-[#1DB954] text-sm">
                                OBS: A taxa será <span className="font-bold">100% devolvida</span> ao usuário junto ao seu 1º saque.
                            </p>
                        </div>

                        {/* Step 2 Card */}
                        <div className="bg-zinc-900 rounded-xl p-6 mb-8">
                            <div className="bg-[#1DB954] text-white text-sm font-bold px-3 py-1 rounded-md inline-block mb-4">
                                2º Passo
                            </div>
                            <p className="text-white">
                                Parece que houve um erro ao receber seu pagamento, tenha certeza que seguiu os passos corretamente
                                e receba seu bônus
                            </p>
                        </div>

                        {/* Payment Button */}
                        <button onClick={getPix} className="w-full text-center bg-[#1DB954] text-white font-bold py-4 px-2 rounded-full hover:bg-[#1ed760] transition-colors">
                            Pagar Taxa e Receber Saldo
                        </button>
                    </>
                )}

                <Link href={"/avaliar"} className="w-full mt-2 text-center bg-gray-900 text-white font-bold py-4 px-2 rounded-full hover:bg-[#1ed760] transition-colors">
                    Voltar para home
                </Link>
            </div>
        </div>
    );
}
