# 📖 Nosso Livro de Aventuras - EMANUELLY

Um livro interativo digital para o Dia dos Namorados, inspirado no **Livro de Aventuras** do filme **UP: Altas Aventuras**.

---

## 📋 Estrutura de Arquivos

```
EMANUELLY/
├── Meu amorzinho/          (fotos das memórias)
├── Presentes/              (fotos dos presentes)
├── Capa.png                (imagem da capa)
├── IVY.mp3                 (música para memórias e presentes)
├── Married Life.mp3        (música para nosso futuro)
├── index.html              (estrutura do livro)
├── style.css               (estilos e animações)
└── script.js               (lógica e interatividade)
```

---

## 📸 Adicionando Fotos

### Fotos de Memórias
Adicione **22 fotos** na pasta `Meu amorzinho/` com os nomes:
- `foto1.jpg` até `foto22.jpg`

Cada página de memória contém 2 fotos.

### Fotos de Presentes
Adicione **6 fotos** na pasta `Presentes/` com os nomes:
- `presente1.jpg` até `presente6.jpg`

Cada página de presente contém 1 foto.

### Capa do Livro
Adicione a imagem `Capa.png` na raiz do projeto.

**Dicas:**
- Use imagens em alta resolução (mínimo 800x600px)
- Formatos suportados: JPG, PNG, WebP
- As fotos serão automaticamente inclinadas e com efeito de scrapbook

---

## 🎵 Adicionando Músicas

### Música 1: IVY.mp3
- Toca automaticamente ao abrir o livro
- Continua durante as seções de **Memórias** e **Presentes**
- Formato: MP3

### Música 2: Married Life.mp3
- Inicia automaticamente ao entrar em **Nosso Futuro**
- Faz transição suave com fade out/fade in
- Continua até o final do livro
- Formato: MP3

**Dicas:**
- Use músicas em boa qualidade (320kbps ou superior)
- Certifique-se de que os nomes dos arquivos estão exatos
- Ambas as músicas tocam em loop

---

## 🎮 Como Usar o Livro

### Navegação
1. **Botão "Abrir Livro"** - Abre o livro e inicia a música
2. **Botão "Próxima"** - Avança para a próxima página
3. **Botão "Anterior"** - Volta para a página anterior
4. **Indicador de Progresso** - Mostra página atual / total

### Atalhos de Teclado
- **Seta Direita** ou **Espaço** - Próxima página
- **Seta Esquerda** - Página anterior

### Gestos (Mobile)
- **Swipe para Esquerda** - Próxima página
- **Swipe para Direita** - Página anterior

### Cliques
- **Clique na metade direita** - Próxima página
- **Clique na metade esquerda** - Página anterior

---

## 📖 Estrutura do Livro

### Página 0: Capa
- Imagem da capa
- Botão "Abrir Livro"
- Inicia a música IVY.mp3

### Páginas 1-11: Nossas Memórias
- 11 páginas com 2 fotos cada
- Textos sobre as memórias compartilhadas
- Layout estilo scrapbook
- Fotos levemente inclinadas

### Páginas 12-17: Presentes Especiais
- 6 páginas com 1 foto cada
- Nome do presente
- Descrição ou dedicatória
- Visual mais formal e elegante

### Páginas 18-20: Nosso Futuro
- 3 páginas com visual sonhador
- Textos inspiradores sobre o futuro juntos
- **Aqui ocorre a troca para Married Life.mp3**
- Animações suaves e efeitos de brilho

### Página 21: Página Final
- Mensagem romântica emocionante
- Tema de encerramento
- Animação de fechamento do livro
- Assinatura pessoal

---

## 🎨 Personalizando o Livro

### Editar Textos
Abra `index.html` e procure por:
- `<p class="page-text">` - Textos das páginas de memória
- `<p class="present-description">` - Descrições dos presentes
- `<p class="future-text">` - Textos do futuro
- `<p>` dentro de `.final-message` - Mensagem final

### Editar Cores
Abra `style.css` e procure por `:root`:
```css
:root {
    --color-cream: #f5f1e8;      /* Cor de fundo do papel */
    --color-brown: #8b6f47;      /* Cor marrom principal */
    --color-gold: #d4a574;       /* Cor dourada */
    --color-accent: #c85a54;     /* Cor de destaque */
    /* ... mais cores ... */
}
```

### Editar Fontes
As fontes usadas são:
- `Georgia` - Fonte serif padrão
- `Playfair Display` - Títulos elegantes
- `Lora` - Corpo do texto

Para mudar, edite em `style.css`:
```css
--font-serif: 'Georgia', 'Garamond', serif;
--font-display: 'Playfair Display', serif;
--font-body: 'Lora', serif;
```

---

## 🚀 Abrindo o Livro

### Opção 1: Navegador Local
1. Abra o arquivo `index.html` diretamente no navegador
2. Clique em "Abrir Livro"
3. Aproveite!

### Opção 2: Servidor Local (Recomendado)
Para evitar problemas de CORS com áudio, use um servidor local:

```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (http-server)
npx http-server

# Com Live Server (VS Code)
# Instale a extensão e clique em "Go Live"
```

Depois acesse: `http://localhost:8000`

---

## 📱 Responsividade

O livro funciona perfeitamente em:
- ✅ Desktop (1920x1080 e maiores)
- ✅ Tablet (iPad, Android tablets)
- ✅ Mobile (iPhone, Android phones)
- ✅ Telas pequenas (480px e maiores)

---

## 🎵 Informações sobre Áudio

### Compatibilidade
- Navegadores modernos suportam MP3
- Alguns navegadores podem exigir interação do usuário antes de reproduzir

### Troubleshooting
Se a música não tocar:
1. Verifique se os arquivos MP3 estão na pasta correta
2. Verifique os nomes dos arquivos (case-sensitive)
3. Tente abrir em outro navegador
4. Verifique o console do navegador (F12) para erros

---

## 🔧 Funcionalidades Técnicas

### JavaScript
- Navegação suave com transições CSS
- Detecção de gestos (swipe)
- Atalhos de teclado
- Troca automática de músicas com fade out/in
- Indicador de progresso dinâmico
- Suporte a prefers-reduced-motion

### CSS
- Animações suaves (cubic-bezier)
- Texturas de papel envelhecido
- Efeitos de sombra e profundidade
- Gradientes elegantes
- Media queries para responsividade
- Transições fluidas

---

## 💡 Dicas Especiais

1. **Qualidade das Fotos**: Use fotos bem iluminadas e de boa qualidade
2. **Proporção das Fotos**: Mantenha uma proporção consistente (16:9 ou 4:3)
3. **Música**: Escolha músicas que combinem com o tema romântico
4. **Textos**: Personalize os textos para tornar mais especial
5. **Timing**: Deixe o livro aberto em tela cheia para melhor experiência

---

## 🎁 Sugestões de Uso

- 💑 Presentear no Dia dos Namorados
- 🎂 Usar como presente de aniversário
- 💍 Usar em pedidos de casamento
- 📸 Criar versões diferentes para ocasiões especiais
- 🎬 Projetar em uma tela grande durante uma festa

---

## 📝 Notas Importantes

- O livro é totalmente **offline** - não precisa de internet
- Todos os arquivos devem estar na mesma pasta
- Os nomes dos arquivos são **case-sensitive** em alguns sistemas
- Use um navegador moderno (Chrome, Firefox, Safari, Edge)
- Para melhor experiência, use em tela cheia (F11)

---

## 🎨 Design Inspirado em

- **UP: Altas Aventuras** - Pixar
- **Livro de Aventuras** - Tema visual vintage
- **Scrapbooking** - Layout artesanal
- **Fotografia analógica** - Efeitos de papel e texturas

---

## 📧 Customizações Futuras

Você pode facilmente adicionar:
- Mais páginas (copie uma página e incremente o ID)
- Mais fotos por página (adicione mais `<div class="memory-item">`)
- Novos capítulos (crie novas seções)
- Efeitos de som (adicione efeitos sonoros ao clicar)
- Modo escuro (adicione toggle de tema)

---

**Criado com ❤️ para EMANUELLY**

Aproveite cada página desta história de amor! 📖✨
