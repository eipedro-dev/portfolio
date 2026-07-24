"use client";

import {
  ChromaFlow,
  FilmGrain,
  FlutedGlass,
  Shader,
  Swirl,
} from "shaders/react";

/**
 * Fundo shader do Hero (WebGPU), isolado em um chunk próprio.
 * É carregado via next/dynamic APÓS a primeira pintura — o engine
 * pesado fica fora do bundle inicial e não atrasa o LCP.
 */
export default function HeroShader() {
  return (
    <div className="hero-shader-in h-full w-full">
      <Shader
        className="h-full w-full"
        style={{ width: "100%", height: "100%" }}
      >
        <Swirl colorA="#ffffff" colorB="#f0f0f0" detail={1.7} />
        <ChromaFlow
          baseColor="#ffffff"
          downColor="#ff5f03"
          leftColor="#ff5f03"
          rightColor="#ff5f03"
          upColor="#ff5f03"
          momentum={13}
          radius={3.5}
        />
        <FlutedGlass
          aberration={0.61}
          angle={31}
          frequency={8}
          highlight={0.12}
          highlightSoftness={0}
          lightAngle={-90}
          refraction={4}
          shape="rounded"
          softness={1}
          speed={0.15}
        />
        <FilmGrain strength={0.05} />
      </Shader>
    </div>
  );
}
