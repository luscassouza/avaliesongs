import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1DB954] w-full flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated dots background */}
      <div className="absolute inset-0 opacity-20">
        {Array(20).fill(0).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `twinkle ${Math.random() * 2 + 1}s infinite`
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="flex flex-col items-center text-center z-10 max-w-md">
        {/* Spotify Logo */}
        <div className="mb-8">
          <Image
            src="https://newsroom.spotify.com/wp-content/themes/ftr/assets/images/spotify-logo.png"
            alt="Spotify Logo"
            width={180}
            height={54}
            priority
          />
        </div>


        <h1 className="text-white text-2xl md:text-3xl font-bold  max-w-sm">
          Ganhe de R$150 á R$450 por dia avaliando músicas.
        </h1>


        <div className="-mt-20">
          <Image
           className="-mb-4"
            src="/inicial.png"
            alt="Person listening to music"
            width={300}
            height={300}
            priority
          />
        </div>

        <Link href={"/avaliar"} className="bg-[#8C52FF] text-white px-8 py-3  rounded-full font-semibold 
                         hover:bg-[#7B46E3] transition-colors duration-200 
                         transform hover:scale-105 active:scale-95 -mt-10">
          COMECE A AVALIAR AGORA
        </Link>
      </div>


    </div>
  );
}
