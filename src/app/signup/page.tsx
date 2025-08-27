'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'

export default function SignUpPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [erro, setErro] = useState('')
    const [loading, setLoading] = useState(false)
    const { signUp } = useAuth()

    const register = async () => { 
        if(email === "" || password === "" || confirmPassword === "" ){
            setErro("Preencha todos os campos")
            return
        }
        
        if(password !== confirmPassword){
            setErro("As senhas não coincidem")
            return
        }
        
        if(password.length < 6){
            setErro("A senha deve ter pelo menos 6 caracteres")
            return
        }
        
        setLoading(true)
        setErro('')
        
        const { data, error } = await signUp(email, password)
        
        if (error) {
            setErro('Erro ao criar conta: ' + error.message)
            setLoading(false)
            return
        }
        
        if (data.user) {
            router.push('/avaliar')
        }
        
        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-black flex items-center justify-center text-white">
            <div className="bg-[#121212] rounded-xl p-6 flex flex-col space-y-3 text-center shadow-xl">
                <span className={`text-red-600 ${erro !== "" ? "block": "hidden"}`}>{erro}</span>
                <div className="w-36 mx-auto">
                    <svg viewBox="0 0 1134 340" fill="#1DB954">
                        <title>Spotify</title>
                        <path d="M8 171c0 92 76 168 168 168s168-76 168-168S268 4 176 4 8 79 8 171zm230 78c-39-24-89-30-147-17-14 2-16-18-4-20 64-15 118-8 162 19 11 7 0 24-11 18zm17-45c-45-28-114-36-167-20-17 5-23-21-7-25 61-18 136-9 188 23 14 9 0 31-14 22zM80 133c-17 6-28-23-9-30 59-18 159-15 221 22 17 9 1 37-17 27-54-32-144-35-195-19zm379 91c-17 0-33-6-47-20-1 0-1 1-1 1l-16 19c-1 1-1 2 0 3 18 16 40 24 64 24 34 0 55-19 55-47 0-24-15-37-50-46-29-7-34-12-34-22s10-16 23-16 25 5 39 15c0 0 1 1 2 1s1-1 1-1l14-20c1-1 1-1 0-2-16-13-35-20-56-20-31 0-53 19-53 46 0 29 20 38 52 46 28 6 32 12 32 22 0 11-10 17-25 17zm95-77v-13c0-1-1-2-2-2h-26c-1 0-2 1-2 2v147c0 1 1 2 2 2h26c1 0 2-1 2-2v-46c10 11 21 16 36 16 27 0 54-21 54-61s-27-60-54-60c-15 0-26 5-36 17zm30 78c-18 0-31-15-31-35s13-34 31-34 30 14 30 34-12 35-30 35zm68-34c0 34 27 60 62 60s62-27 62-61-26-60-61-60-63 27-63 61zm30-1c0-20 13-34 32-34s33 15 33 35-13 34-32 34-33-15-33-35zm140-58v-29c0-1 0-2-1-2h-26c-1 0-2 1-2 2v29h-13c-1 0-2 1-2 2v22c0 1 1 2 2 2h13v58c0 23 11 35 34 35 9 0 18-2 25-6 1 0 1-1 1-2v-21c0-1 0-2-1-2h-2c-5 3-11 4-16 4-8 0-12-4-12-12v-54h30c1 0 2-1 2-2v-22c0-1-1-2-2-2h-30zm129-3c0-11 4-15 13-15 5 0 10 0 15 2h1s1-1 1-2V93c0-1 0-2-1-2-5-2-12-3-22-3-24 0-36 14-36 39v5h-13c-1 0-2 1-2 2v22c0 1 1 2 2 2h13v89c0 1 1 2 2 2h26c1 0 1-1 1-2v-89h25l37 89c-4 9-8 11-14 11-5 0-10-1-15-4h-1l-1 1-9 19c0 1 0 3 1 3 9 5 17 7 27 7 19 0 30-9 39-33l45-116v-2c0-1-1-1-2-1h-27c-1 0-1 1-1 2l-28 78-30-78c0-1-1-2-2-2h-44v-3zm-83 3c-1 0-2 1-2 2v113c0 1 1 2 2 2h26c1 0 1-1 1-2V134c0-1 0-2-1-2h-26zm-6-33c0 10 9 19 19 19s18-9 18-19-8-18-18-18-19 8-19 18zm245 69c10 0 19-8 19-18s-9-18-19-18-18 8-18 18 8 18 18 18zm0-37c10 0 19-8 19-18s-9-18-19-18-18 8-18 18 8 18 18 18z"></path>
                    </svg>
                </div>

                <h2 className="text-2xl font-bold mb-3 leading-tight">
                    Crie sua conta no <br /> Spotify Brasil
                </h2>
                <h6 className="text-sm text-white/70 mb-6 leading-relaxed">
                    Faça seu <b>cadastro</b> e comece a ganhar comissão por avaliações<br />
                </h6>

                <div className="flex flex-col gap-4 mb-6">
                    <input
                        onChange={(e) => { 
                            setErro("")
                            setEmail(e.target.value)
                        }}
                        type="email"
                        placeholder="Digite seu e-mail"
                        required
                        className="bg-[#282828] text-white placeholder-white/50 text-base px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                    />
                    <input
                        onChange={(e) => {
                            setErro("")
                            setPassword(e.target.value)
                        }}
                        type="password"
                        placeholder="Senha (mínimo 6 caracteres)"
                        required
                        className="bg-[#282828] text-white placeholder-white/50 text-base px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                    />
                    <input
                        onChange={(e) => {
                            setErro("")
                            setConfirmPassword(e.target.value)
                        }}
                        type="password"
                        placeholder="Confirme sua senha"
                        required
                        className="bg-[#282828] text-white placeholder-white/50 text-base px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
                    />
                    <button
                        id="cadastrar-btn"
                        type="submit"
                        onClick={register}
                        disabled={loading}
                        className="bg-gradient-to-r cursor-pointer from-[#1DB954] to-[#143b21] text-white font-bold text-base py-3 rounded-full hover:from-[#1ED760] hover:to-[#1DB954] transition disabled:opacity-50"
                    >
                        {loading ? 'Criando conta...' : 'Criar conta e ganhar'}
                    </button>
                    <Link href={"/login"} className="text-white/70 text-sm">
                        Já tem uma conta? Faça login
                    </Link>
                </div>

                <div className="text-center text-xs text-neutral-400">
                    <p>
                        Este site é protegido pelo reCAPTCHA e está sujeito à
                        <b className="text-[#01d661] font-medium">Política de Privacidade</b> e aos
                        <b className="text-[#01d661] font-medium">Termos de Serviço do Google.</b>
                    </p>
                </div>
            </div>
        </div>
    )
}