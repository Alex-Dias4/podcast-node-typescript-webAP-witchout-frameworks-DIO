<!-- #Nome do app
Podcast menager

#descrição
Um app do estilo netflix, aonde possa centralizar diferentes episódios de podcasts separados po categoria


#Dominio
Podcasts feitos em video

#Features / funcionalidades

-listar os episódios podcasts em sessões  de ctegorias
    -[saude, fitnes, mentalidade, humor]
-Filtrar episódis por nome de poscasts -->

# 🎧 Podcast Menager

Um aplicativo estilo Netflix, projetado para centralizar e organizar episódios de podcasts em vídeo, separados por categorias temáticas.

---

## 📌 Descrição

**Podcast Menager** é uma plataforma intuitiva e visualmente atraente que permite aos usuários explorar, assistir e gerenciar episódios de podcasts em vídeo. Com uma interface inspirada em serviços de streaming, o app oferece sessões categorizadas para facilitar a descoberta de conteúdo relevante.

---

## 🌐 Domínio

- Podcasts feitos em video

---

## 🚀 Funcionalidades

- 📂 Listagem de episódios em sessões por categoria:
  - 🧠 Mentalidade
  - 🏋️ Saúde & Fitness
  - 😄 Humor
  - 🧘 Bem-estar & Saúde Mental

- 🔍 Filtrar episódios por nome de poscasts


---

### 🛠️ Futuras Expansões (ideias)
- 📺 Reprodução de vídeos diretamente no app
- ❤️ Sistema de favoritos para salvar episódios
- 🔔 Notificações para novos episódios nas categorias favoritas
- 🔗 Compartilhamento de episódios com amigos
- 🎙️ Integração com plataformas de podcast populares
- 📅 Agenda personalizada com lançamentos futuros
- 🗣️ Comentários e avaliações por episódio

---
## Como

#### Features:

    Listar os episódios podcasts em sessões de categorias

### Como vou implementar:
- Vou retornar em uma api rest (json):
    - O nome do podcast
    - Nome do episódio
    - Imagem de capa
    - Link
    - Categoria

    ```js
    [
    {
        podcastName: "flow",
        episode: "CBUM - flow #319",
        videoId: "pQSuQmUfS30",
        <!-- cover:"https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30", -->
        category: ["saude", "bodybuilder"]
    },
        {
        podcastName: "flow",
        episode: "CBUM - flow #319",
        videoId: "pQSuQmUfS30",
        <!-- cover:"https://i.ytimg.com/vi/pQSuQmUfS30/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCY0Mpjnn8itKAySqpfAgC0QURZKw",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30", -->
        category: ["saude", "bodybuilder"]
    },
        {
        podcastName: "flow",
        episode: "CBUM - flow #319",
        videoId: "pQSuQmUfS30",
        <!-- cover:"https://i.ytimg.com/vi/pQSuQmUfS30/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCY0Mpjnn8itKAySqpfAgC0QURZKw",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30", -->
        category: ["saude", "bodybuilder"]
    }
    ]
    ```
