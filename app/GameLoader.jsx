"use client";

import { useEffect } from "react";

/* Scripts do jogo, em public/. A ORDEM IMPORTA: cada arquivo usa o que os
 * anteriores definiram (THREE, CT, ...). Caminhos relativos ao endereço da
 * página, como os assets que o próprio jogo carrega (assets/...). */
const SCRIPTS = [
  "vendor/three.min.js", // Three.js r147
  "vendor/GLTFLoader.js", // leitura de modelos .glb
  "vendor/SkeletonUtils.js", // cópia de personagens com esqueleto
  "js/data.js", // CONTEÚDO: perguntas, NPCs, textos
  "js/utils.js", // utilitários, texturas, colisão, som
  "js/intro.js", // abertura (logo do CRI + efeito sonoro)
  "js/characters.js", // personagens (fábricas + substitutos provisórios)
  "js/models.js", // modelos 3D externos (GLB), animações, objetos
  "js/atmosphere.js", // tempo, estações, clima, iluminação noturna
  "assets/logos/js/logos.js", // logos dos outdoors (embutidos)
  "assets/texturas/js/texturas.js", // texturas recortadas de fotos (embutidas)
  "js/prefeitura.js", // prédio 1: sede da Prefeitura do Jaboatão
  "js/ouvidoria.js", // prédio 3: Ouvidoria Geral
  "js/casa-festas.js", // área secreta: Bia Festas
  "js/world.js", // cidade, prédios, portões, chefe
  "js/interiors.js", // ambientes internos
  "vendor/firebase-app-compat.js", // Firebase 12.18 (ranking compartilhado)
  "vendor/firebase-firestore-compat.js", // Firestore: banco do ranking online
  "js/ranking.js", // ranking das partidas (online no Firebase ou no navegador)
  "js/touch.js", // controles de toque (celular e tablet)
  "js/ui.js", // interface e diálogos
  "js/game.js", // lógica principal (inicia o jogo)
];

/* Carrega os scripts clássicos (não módulos) depois que o React montou a
 * página. Com async = false o navegador baixa todos em paralelo, mas executa
 * na ordem da lista, como as tags <script> do index.html original. */
export default function GameLoader() {
  useEffect(() => {
    // O jogo só pode iniciar uma vez (o modo estrito do React executa efeitos
    // duas vezes em desenvolvimento).
    if (window.__CT_SCRIPTS_CARREGADOS__) return;
    window.__CT_SCRIPTS_CARREGADOS__ = true;
    for (const src of SCRIPTS) {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onerror = () => console.error("[jogo] não carregou", src);
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
