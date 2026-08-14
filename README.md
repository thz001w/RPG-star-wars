# ⭐ Star Wars RPG 3D ⭐

Um jogo de RPG 3D imersivo ambientado no universo de Star Wars, com combate em tempo real, sistema de níveis e inimigos inteligentes!

## 🚀 Como Jogar

### 🌐 Jogar Online (GitHub Pages)
**Acesse agora**: [https://thz001w.github.io/RPG-star-wars/](https://thz001w.github.io/RPG-star-wars/)

### 💻 Jogar Localmente
1. Clone o repositório ou baixe os arquivos
2. Abra o arquivo `index.html` no seu navegador web
3. Clique em "Iniciar Jogo" no menu principal

### 🚀 Executar com Servidor Local
```bash
# Com Python 3
python -m http.server 8000

# Com Python 2
python -m SimpleHTTPServer 8000

# Com Node.js (se tiver instalado)
npx http-server
```
Depois acesse: `http://localhost:8000`

### 🎮 Controles

| Controle | Ação |
|----------|------|
| **W/A/S/D** | Mover para Frente/Esquerda/Trás/Direita |
| **Mouse** | Controlar a câmera |
| **Clique Esquerdo** | Atacar com o Lightsaber |
| **Espaço** | Pular (em desenvolvimento) |
| **P** | Pausar/Retomar o jogo |
| **I** | Abrir/Fechar Inventário |
| **ESC** | Menu de Pausa |

## 🎯 Objetivo

- **Derrote todos os inimigos** (Stormtroopers e Droids)
- **Ganhe Experiência** matando inimigos
- **Suba de Nível** para ficar mais forte
- **Sobreviva** até derrotar todos os inimigos

## 📊 Sistema de Progressão

### Atributos do Personagem
- **Vida (HP)**: Sua saúde. Quando chegar a 0, você morre
- **Energia**: Usada para atacar. Se regenera automaticamente
- **Nível**: Aumenta quando você ganha experiência suficiente
- **Experiência**: Ganhe 25 XP por inimigo derrotado

### Dificuldade
- 5 inimigos no mapa ao mesmo tempo
- Inimigos atacam quando estão próximos
- Aumente seu nível para ficar mais forte

## 🛠️ Tecnologias Utilizadas

- **Three.js**: Renderização 3D no navegador
- **JavaScript (ES6+)**: Lógica do jogo
- **HTML5 & CSS3**: Interface do usuário
- **WebGL**: Renderização gráfica

## 📁 Estrutura dos Arquivos

```
RPG-star-wars/
├── index.html          # Página principal
├── style.css           # Estilos CSS
├── game.js            # Lógica completa do jogo
└── README.md          # Documentação
```

## 🎨 Recursos do Jogo

### 🌍 Ambiente
- Planeta Tatooine com terreno desértico
- Estrutura alienígena no mapa
- Vegetação exótica
- Rochas e formações naturais
- Iluminação dinâmica

### 👤 Personagem
- Personagem jogável com corpo e cabeça
- Lightsaber com efeito de luz verde
- Sistema de câmera dinâmica
- Colisão com inimigos

### 👽 Inimigos
- **Stormtroopers**: Soldados do Império com blaster
- **Droids**: Robôs com design futurista
- IA inteligente que segue o jogador
- Sistema de ataque em cooldown
- Barra de vida visível

### 📡 Interface (HUD)
- Barra de vida e energia em tempo real
- Painel de missão com objetivo
- Minimapa mostrando posição de inimigos
- Sistema de inventário
- Notificações de ações (dano, level up, etc.)
- Controles exibidos

### 🏆 Sistema de Progressão
- Level Up automático ao ganhar experiência
- Aumento de HP e Ataque com cada level
- Estatísticas visuais no HUD

## 💡 Dicas de Gameplay

1. **Manage sua energia**: Use apenas quando realmente precisar atacar
2. **Fique em movimento**: Não fique parado, os inimigos atacam
3. **Aproveite o terreno**: Use rochas e estruturas para se posicionar melhor
4. **Level up é importante**: Cada nível aumenta sua força
5. **Observe o minimap**: Veja onde os inimigos estão

## 🎮 Desenvolvimento Futuro

- [ ] Som e Música de Star Wars
- [ ] Mais tipos de inimigos
- [ ] Sistema de poder (Force Powers)
- [ ] Mais armas (Blaster, etc)
- [ ] Múltiplos mapas
- [ ] Chefes finais
- [ ] Modo multiplayer
- [ ] Histórias de campanha

## 🚀 Deploy em GitHub Pages

O jogo está configurado para fazer deploy automático em GitHub Pages!

### Para ativar:
1. Vá para: `https://github.com/thz001w/RPG-star-wars/settings/pages`
2. Selecione **Branch**: `main` e **Folder**: `/ (root)`
3. Clique em **Save**
4. Aguarde 1-2 minutos

**Seu jogo estará em**: `https://thz001w.github.io/RPG-star-wars/`

Veja [DEPLOY.md](DEPLOY.md) para instruções detalhadas.

## 📝 Notas Técnicas

- Requer navegador moderno com suporte a WebGL
- Three.js é carregado via CDN
- Funciona em desktop e (parcialmente) em dispositivos móveis
- Sem servidores necessários - jogo local

## 🔗 Links Úteis

- [Three.js Documentation](https://threejs.org/docs/)
- [Star Wars Universe](https://www.starwars.com/)
- [WebGL Guide](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API)

## 📄 Licença

Este projeto é um fan-made para fins educacionais.

---

**Desenvolvido com ❤️ por um Jedi da Web** 🌟

*"May the Force be with you"*

    public void ReceberDano(float dano)
    {
        vidaAtual -= dano;

        if (vidaAtual <= 0)
        {
            Morrer();
        }
    }

    void Morrer()
    {
        Debug.Log("O jogador foi derrotado.");
        gameObject.SetActive(false);
    }
}
