# FDT League - Formula 1 Championship

Uma aplicação web moderna para a liga de automobilismo virtual FDT League, construída com Next.js e hospedada na Vercel.

## 🏎️ Características

- **Design Responsivo**: Adaptado para desktop, tablet e mobile
- **Efeito Parallax**: Hero section com efeito parallax na imagem de fundo
- **Navegação Suave**: Smooth scroll entre as seções
- **Animações**: Transições suaves e animações temáticas de corrida
- **SEO Otimizado**: Meta tags e estrutura otimizada para motores de busca
- **Tema Moderno**: Design inspirado na Fórmula 1 com cores vibrantes

## 🚀 Tecnologias Utilizadas

- **Next.js 14**: Framework React com App Router
- **TypeScript**: Tipagem estática para maior segurança
- **Tailwind CSS**: Framework CSS utilitário
- **Shadcn/ui**: Componentes UI modernos e acessíveis
- **Lucide React**: Ícones SVG otimizados
- **Vercel**: Plataforma de hospedagem e deploy

## 📱 Seções da Aplicação

1. **Início**: Hero section com efeito parallax e call-to-actions
2. **Sobre**: Informações sobre a FDT League e suas características
3. **Times**: Galeria de equipes com estatísticas dos pilotos
4. **Campeonato**: Classificação atual e resultados das últimas corridas
5. **Contatos**: Formulário de contato e informações da comunidade

## 🛠️ Como Executar Localmente

1. Clone o repositório:
\`\`\`bash
git clone <url-do-repositorio>
cd fdt-league
\`\`\`

2. Instale as dependências:
\`\`\`bash
npm install
# ou
yarn install
# ou
pnpm install
\`\`\`

3. Execute o servidor de desenvolvimento:
\`\`\`bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
\`\`\`

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🚀 Deploy na Vercel

### Opção 1: Deploy Automático via GitHub

1. Faça push do código para um repositório GitHub
2. Conecte o repositório na [Vercel](https://vercel.com)
3. A Vercel detectará automaticamente que é um projeto Next.js
4. O deploy será feito automaticamente

### Opção 2: Deploy via CLI

1. Instale a CLI da Vercel:
\`\`\`bash
npm install -g vercel
\`\`\`

2. Execute o deploy:
\`\`\`bash
vercel
\`\`\`

3. Siga as instruções no terminal

## 📁 Estrutura do Projeto

\`\`\`
├── app/
│   ├── globals.css          # Estilos globais e tokens de design
│   ├── layout.tsx           # Layout principal da aplicação
│   └── page.tsx             # Página inicial
├── components/
│   ├── ui/                  # Componentes base do Shadcn/ui
│   ├── navigation.tsx       # Barra de navegação fixa
│   ├── hero-section.tsx     # Seção hero com parallax
│   ├── about-section.tsx    # Seção sobre a liga
│   ├── teams-section.tsx    # Seção de times e pilotos
│   ├── championship-section.tsx # Classificação do campeonato
│   └── contact-section.tsx  # Formulário de contato
├── lib/
│   └── utils.ts             # Utilitários e helpers
└── README.md
\`\`\`

## 🎨 Personalização

### Cores do Tema

As cores podem ser personalizadas no arquivo `app/globals.css` através das variáveis CSS:

- `--primary`: Cor principal (verde)
- `--secondary`: Cor secundária (verde claro)
- `--accent`: Cor de destaque
- `--background`: Cor de fundo
- `--foreground`: Cor do texto

### Fontes

O projeto usa duas fontes do Google Fonts:
- **Geist**: Para títulos e textos importantes
- **Manrope**: Para textos do corpo

## 📊 Performance e SEO

- **Core Web Vitals**: Otimizado para LCP, FID e CLS
- **Meta Tags**: Configuradas para SEO e redes sociais
- **Imagens Otimizadas**: Uso do componente Image do Next.js
- **Lazy Loading**: Carregamento sob demanda dos componentes
- **Responsive Design**: Adaptado para todos os dispositivos

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte e dúvidas:
- Email: contato@fdtleague.com
- Discord: [Link da comunidade]
- GitHub Issues: Para reportar bugs ou sugerir melhorias
"# LIGA-CCM" 
