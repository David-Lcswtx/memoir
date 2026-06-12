# Memoir ⏳ - Máquina do Tempo Digital

> Um diário visual atemporal para documentar sonhos, registrar a evolução pessoal e enviar mensagens para o futuro.

## 📖 Sobre o Projeto
O **Memoir** é um sistema projetado para solucionar a fragilidade da memória ao longo do tempo. Ele funciona como uma "Máquina do Tempo" digital, permitindo que os usuários criem cartas, e-mails e registros visuais com entrega programada para meses ou anos à frente. O foco principal é o registro visual e textual de metas, transições de vida e memórias afetivas.

### 🎯 Público-Alvo
* **Estudantes e Planejadores de Carreira:** Jovens adultos (18-30 anos) que desejam registrar metas para conferir resultados futuramente.
* **Entusiastas de Memórias:** Pessoas que valorizam o registro de momentos especiais para familiares ou para o seu "eu do futuro".
* **Indivíduos em Transição:** Pessoas passando por grandes mudanças (ex: mudança de cidade/país) que buscam documentar os sentimentos do presente.

---

## ✨ Funcionalidades Principais
* **Cápsula do Tempo:** Agendamento preciso de mensagens para o futuro usando seletor temporal.
* **Anexo de Mídia:** Upload de fotos para acompanhar o registro escrito.
* **Visibilidade Flexível:** Configuração de mensagens como "Privadas" (pessoais) ou "Públicas" (compartilhadas na comunidade).
* **Feed da Comunidade:** Leitura de histórias públicas inspiradoras de outros usuários, com suporte a interações (Curtir/Comentar).
* **Sistema de Feedbacks:** Área dedicada para ler relatos de transformação e enviar o próprio depoimento sobre a plataforma.

---

## 🎨 UX e Design Visual
O design foi concebido com foco em uma **UX Emocional**, priorizando a introspecção e a facilidade de leitura.

* **Paleta de Cores:** Tons profundos e pastéis de azul (`#1F487E`, `#396399`, `#BBD0ED`), transmitindo calma, confiança e foco.
* **Tipografia Híbrida:** * *Serif* (`Times New Roman`): Utilizada no corpo das mensagens e feedbacks para simular a estética intimista de cartas/livros.
    * *Sans-Serif* (`Arial`, `Helvetica`): Aplicada em botões, menus e interface geral para leitura limpa e moderna.
* **Benchmark & Referências:** FutureMe (Foco textual), GoodTrust (Organização em cards), LetterMeLater (Agendamento funcional) e Capsule Time (Uso de respiros em branco).

---

## 📱 Estrutura de Telas (Front-end)
O protótipo atual foi construído em relação ao design original, contendo 8 interfaces principais responsivas:

1.  `login.html`: Entrada do usuário com suporte planejado a Login Social.
2.  `cadastro.html`: Registro de nova conta.
3.  `home.html` (Dashboard): Caixa de escrita rápida, agendamento e exibição dos planos gratuitos.
4.  `perfil.html`: Visão geral do usuário (David Lucas) com histórico de mensagens enviadas.
5.  `editar-perfil.html`: Formulário em grade para atualização de informações e bio.
6.  `comunidade.html`: Feed de histórias públicas com design imersivo.
7.  `feedbacks.html`: Mural de depoimentos reais de usuários.
8.  `escrever-feedback.html`: Editor limpo para envio de relatos sobre o app.

---

## 🛠️ Tecnologias Utilizadas
* **HTML5:** Semântica estrutural limpa.
* **CSS3:** Estilização global e específica, utilizando Flexbox, variáveis nativas (planejado) e controle rígido de tipografia e *scrollbars* customizadas.
