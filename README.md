# A Carta Que Se Escreve Sozinha 💌

Um site romântico interativo que simula uma carta sendo escrita em tempo real, criando uma experiência emocional e íntima.

## ✨ Funcionalidades

- **Tela Inicial**: Mensagem de abertura com transição suave
- **Efeito de Escrita**: Texto aparece letra por letra (efeito máquina de escrever)
- **Pausas Naturais**: Delays entre frases para criar ritmo emocional
- **Surpresa Final**: Mensagem especial após a carta
- **Contador de Dias**: Mostra quantos dias juntos (configurável)
- **Botão de Música**: Para tocar "nossa música"

## 🛠️ Tecnologias

- **React.js** - Framework principal
- **Tailwind CSS** - Estilização
- **Framer Motion** - Animações suaves
- **Vite** - Build tool
- **TypeScript** - Tipagem

## 🚀 Como Usar

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

3. Acesse `http://localhost:5173`

## ⚙️ Personalização

### Alterar a Data Inicial (Contador de Dias)

Em `src/components/FinalMessage.tsx`, altere a linha:
```typescript
const startDate = useMemo(() => new Date('2024-01-01'), [])
```

### Alterar o Conteúdo da Carta

Em `src/components/Letter.tsx`, edite o array `letterContent`:
```typescript
const letterContent: LetterLine[] = [
  { text: 'Sua mensagem aqui...', delay: 500, speed: 60 },
  // ...
]
```

- `text`: O texto da linha
- `delay`: Tempo de espera antes de começar (ms)
- `speed`: Velocidade de digitação (ms por letra)
- Linhas vazias (`text: ''`) criam pausas

### Adicionar Música

Para adicionar uma música real, você pode:
1. Colocar um arquivo de áudio em `public/`
2. Usar a API de áudio do navegador no componente `MusicButton`

## 📁 Estrutura

```
src/
├── components/
│   ├── Intro.tsx        # Tela inicial
│   ├── Letter.tsx       # Carta principal
│   ├── TypingText.tsx   # Efeito de digitação
│   └── FinalMessage.tsx # Mensagem final + contador
├── App.tsx              # Componente principal
├── main.tsx             # Entry point
└── index.css            # Estilos globais
```

## 💝 Feito com amor
