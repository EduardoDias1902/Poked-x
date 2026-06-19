<div align="center">
  <img src="https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png" alt="Pokédex Banner" width="300" />
  
  <br />
  <br />

  <h1>🔴 Pokédex Ultra-Premium</h1>

  <p>
    <strong>Uma experiência imersiva e responsiva no universo Pokémon, construída com as tecnologias mais modernas do ecossistema web.</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind" />
    <img src="https://img.shields.io/badge/Framer_Motion-3D-purple?style=for-the-badge&logo=framer" alt="Framer Motion" />
  </p>

  <p>
    <a href="#-sobre">Sobre</a> •
    <a href="#-funcionalidades">Funcionalidades</a> •
    <a href="#-tecnologias">Tecnologias</a> •
    <a href="#-como-executar">Como Executar</a>
  </p>
</div>

---

## 📖 Sobre o Projeto

A **Pokédex Ultra-Premium** não é apenas mais uma lista de Pokémon. É um tributo ao design clássico do dispositivo utilizado por milhares de treinadores, reimaginado como uma aplicação web de alto nível. Com efeitos de *glassmorphism*, física 3D nos cards, cores autênticas da franquia e um sistema de carregamento inteligente, esta aplicação visa extrair o máximo das APIs modernas dos navegadores e do Next.js.

---

## ✨ Funcionalidades

<table>
  <tr>
    <td width="50%">
      <h3>🌍 Navegação por Geração</h3>
      Navegue por todas as 9 gerações (de Kanto a Paldea) através de uma barra de navegação fluida. O sistema faz paginação inteligente respeitando os limites originais de cada jogo!
    </td>
    <td width="50%">
      <h3>🎨 UI 100% Autêntica</h3>
      A interface replica a lendária "Pokédex Vermelha" com sua lente central e luzes de status, utilizando CSS avançado (Gradients e Sombras) para parecer um dispositivo de verdade.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🎵 Imersão Sonora</h3>
      Cada Pokémon possui um botão magnético estilizado para tocar seus <strong>Gritos (Cries)</strong> autênticos carregados diretamente da PokéAPI.
    </td>
    <td width="50%">
      <h3>💫 Animações 3D</h3>
      Os cartões de cada criatura reagem ao movimento do mouse graças ao <code>framer-motion</code>, enquanto as barras de <em>stats</em> (atributos) animam de acordo com a força de cada Pokémon!
    </td>
  </tr>
</table>

---

## 🛠 Tecnologias

A aplicação foi construída para voar alto utilizando as bibliotecas mais atuais:
* 🍃 **[POkeApiSite](https://pokeapipokedex.vercel.app/)** acesse no navegador direto no Vercel.
* ⚡ **[Next.js 15+](https://nextjs.org/)** com App Router.
* ⚛️ **[React 19](https://react.dev/)** para renderização ultra-rápida.
* 💅 **[Tailwind CSS v4](https://tailwindcss.com/)** permitindo um CSS limpo e manutenção simples de tokens de cores baseadas nos tipos (ex: `--pokedex-red`).
* 🎬 **[Framer Motion](https://www.framer.com/motion/)** responsável pelas animações suaves, Shared Layouts e cálculos de perspectiva 3D dos cartões.
* 🐻 **[Zustand](https://docs.pmnd.rs/zustand/)** lidando com todo o estado global e a paginação das gerações.
* 🧩 **[PokéAPI](https://pokeapi.co/)** o fantástico banco de dados de código aberto.

---

## 🚀 Como Executar Localmente

Siga o passo a passo abaixo para rodar a sua Pokédex no seu ambiente de desenvolvimento local.

> **Pré-requisitos**: Certifique-se de ter o `Node.js` (v18+ recomendado) instalado na sua máquina.

```bash
# 1. Clone o repositório para a sua máquina
$ git clone https://github.com/seu-usuario/pokedex-ultra-premium.git

# 2. Acesse a pasta do projeto
$ cd pokedex-ultra-premium

# 3. Instale todas as dependências mágicas
$ npm install

# 4. Inicie o servidor
$ npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador favorito.

---

<div align="center">
  <p>Feito com muita dedicação para fãs e desenvolvedores. 🧢</p>
  <p><i>"Gotta catch 'em all!"</i></p>
</div>
