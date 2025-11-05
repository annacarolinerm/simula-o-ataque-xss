// APLICAÇÃO VULNERÁVEL - NÃO USE EM PRODUÇÃO!
// Este código está intencionalmente vulnerável para fins educacionais

let comments = [];

// Carregar comentários salvos (se existirem)
function loadComments() {
    const saved = localStorage.getItem('vulnerable_comments');
    if (saved) {
        comments = JSON.parse(saved);
        renderComments();
    }
}

// Salvar comentários
function saveComments() {
    localStorage.setItem('vulnerable_comments', JSON.stringify(comments));
}

// Renderizar comentários - VULNERÁVEL!
function renderComments() {
    const commentsList = document.getElementById('commentsList');
    const noComments = document.getElementById('noComments');
    
    if (comments.length === 0) {
        noComments.style.display = 'block';
        commentsList.innerHTML = '';
        return;
    }
    
    noComments.style.display = 'none';
    
    // VULNERABILIDADE: Usando innerHTML sem sanitização!
    commentsList.innerHTML = comments.map(comment => `
        <div class="comment">
            <div class="comment-author">${comment.name}</div>
            <div class="comment-date">${comment.date}</div>
            <div class="comment-content">${comment.text}</div>
        </div>
    `).join('');
}

// Adicionar comentário - VULNERÁVEL!
function addComment(name, text) {
    const comment = {
        name: name, // VULNERÁVEL: sem sanitização
        text: text, // VULNERÁVEL: sem sanitização
        date: new Date().toLocaleString('pt-BR')
    };
    
    comments.unshift(comment);
    saveComments();
    renderComments();
}

// Limpar todos os comentários
function clearComments() {
    if (confirm('Tem certeza que deseja limpar todos os comentários?')) {
        comments = [];
        localStorage.removeItem('vulnerable_comments');
        renderComments();
    }
}

// Handler do formulário
document.getElementById('commentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const comment = document.getElementById('comment').value;
    
    // VULNERÁVEL: Nenhuma validação ou sanitização!
    addComment(name, comment);
    
    // Limpar formulário
    this.reset();
});

// Carregar comentários ao iniciar
loadComments();