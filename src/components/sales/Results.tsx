function Ring({ pct }: { pct: number }) {
  return (
    <div
      className="relative flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full"
      style={{ background: `conic-gradient(#b17246 ${pct}%, #f1e4da 0)` }}
      role="img"
      aria-label={`${pct}%`}
    >
      <div className="absolute inset-[7px] rounded-full bg-white" />
      <span className="relative font-body text-[16px] font-bold text-caramel">{pct}%</span>
    </div>
  );
}

export default function Results() {
  const rows = [
    { pct: 95, text: "tiveram uma virada na “surdez seletiva”, nos pulos e nas mordidas." },
    { pct: 92, text: "acabaram com os nós dolorosos na pelagem e evitaram a tosa “máquina zero”." },
    { pct: 97, text: "curaram a ansiedade do “cão chiclete” e finalmente saem de casa sem culpa." },
  ];
  return (
    <section className="mx-auto mt-[44px] max-w-[742px] px-4 md:mt-[46px] md:px-0">
      <h2 className="text-center font-heading text-[24px] font-bold tracking-[0.6px] text-ink md:text-[32px]">
        Resultados Reais de Clientes Recentes
      </h2>
      <div className="mt-[16px] border-t border-[#ececec]">
        {rows.map((r) => (
          <div key={r.pct} className="flex items-center gap-[20px] border-b border-[#ececec] py-[11px]">
            <Ring pct={r.pct} />
            <p className="font-body text-[14px] leading-[1.6] tracking-[0.6px] text-ink2 md:text-[16px]">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
