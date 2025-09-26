function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Full-bleed gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_0%_0%,#5CB3FF_0%,transparent_40%),linear-gradient(135deg,#5B7CF7_0%,#7C4DCE_100%)]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">GetMobi</h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-8">
          Device-Lock Based Smartphone Financing
        </h2>

        <div className="space-y-2 mb-12">
          <p className="text-white text-opacity-90">La página está funcionando correctamente</p>
          <p className="text-white text-opacity-90">JavaScript está ejecutándose correctamente</p>
        </div>

        {/* Status Card */}
        <div className="max-w-sm mx-auto">
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl border border-white border-opacity-20 px-6 py-5">
            <div className="space-y-3" aria-live="polite">
              <div className="flex items-center justify-center space-x-3">
                <span className="text-green-400 text-xl">✅</span>
                <span className="text-white text-sm">Servidor funcionando</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <span className="text-green-400 text-xl">✅</span>
                <span className="text-white text-sm">JavaScript ejecutándose</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <span className="text-green-400 text-xl">✅</span>
                <span className="text-white text-sm">Página cargada correctamente</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
