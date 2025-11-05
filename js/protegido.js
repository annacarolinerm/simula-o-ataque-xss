// APLICAÇÃO PROTEGIDA - Implementação Segura
// Este código demonstra boas práticas de segurança

let comments = [];

// Função de sanitização - Remove tags HTML e caracteres perigosos
function sanitizeInput(input) {
    if (typeof input !== 'string') return '';
    
    // Remove tags HTML
    let sanitized = input.replace(/<[^>]*>/g, '');
    
    // Escape de caracteres especiais
    const escapeMap = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '/': '&#x2F;'
    };
    
    sanitized = sanitized.replace(/[&<>"'/]/g, (char) => escapeMap[char]);
    
    // Remove scripts e eventos inline
    sanitized = sanitized.replace(/on\w+\s*=\s*["'][^"']*["']/gi, '');
    sanitized = sanitized.replace(/javascript:/gi, '');
    
    return sanitized.trim();
}

// Validar entrada
function validateInput(name, text) {
    const errors = [];
    
    if (!name || name.length === 0) {
        errors.push('Nome é obrigatório');
    }
    
    if (name.length > 50) {
        errors.push('Nome muito longo (máximo 50 caracteres)');
    }
    
    if (!text || text.length === 0) {
        errors.push('Comentário é obrigatório');
    }
    
    if (text.length > 500) {
        errors.push('Comentário muito longo (máximo 500 caracteres)');
    }
    
    return errors;
}

// Carregar comentários salvos de forma segura
function loadComments() {
    try {
        const saved = localStorage.getItem('protected_comments');
        if (saved) {
            const parsed = JSON.parse(saved);
            // Validar que os dados carregados são um array
            if (Array.isArray(parsed)) {
                // Re-sanitizar ao carregar (defesa em profundidade)
                comments = parsed.map(c => ({
                    name: sanitizeInput(c.name),
                    text: sanitizeInput(c.text),
                    date: c.date
                }));
                renderComments();
            }
        }
    } catch (error) {
        console.error('Erro ao carregar comentários:', error);
        comments = [];
    }
}

// Salvar comentários
function saveComments() {
    try {
        localStorage.setItem('protected_comments', JSON.stringify(comments));
    } catch (error) {
        console.error('Erro ao salvar comentários:', error);
    }
}

// Renderizar comentários de forma SEGURA
function renderComments() {
    const commentsList = document.getElementById('commentsList');
    const noComments = document.getElementById('noComments');
    
    if (comments.length === 0) {
        noComments.style.display = 'block';
        commentsList.innerHTML = '';
        return;
    }
    
    noComments.style.display = 'none';
    
    // SEGURO: Limpar o container
    commentsList.innerHTML = '';
    
    // SEGURO: Criar elementos DOM de forma programática
    comments.forEach(comment => {
        // Criar estrutura do comentário
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment';
        
        // Nome do autor - USANDO textContent
        const authorDiv = document.createElement('div');
        authorDiv.className = 'comment-author';
        authorDiv.textContent = comment.name; // SEGURO: textContent não interpreta HTML
        
        // Data
        const dateDiv = document.createElement('div');
        dateDiv.className = 'comment-date';
        dateDiv.textContent = comment.date;
        
        // Conteúdo do comentário - USANDO textContent
        const contentDiv = document.createElement('div');
        contentDiv.className = 'comment-content';
        contentDiv.textContent = comment.text; // SEGURO: textContent não interpreta HTML
        
        // Montar a estrutura
        commentDiv.appendChild(authorDiv);
        commentDiv.appendChild(dateDiv);
        commentDiv.appendChild(contentDiv);
        
        // Adicionar ao container
        commentsList.appendChild(commentDiv);
    });
}

// Adicionar comentário de forma SEGURA
function addComment(name, text) {
    // Validar entrada
    const errors = validateInput(name, text);
    if (errors.length > 0) {
        alert('Erros de validação:\n' + errors.join('\n'));
        return false;
    }
    
    // Sanitizar entrada
    const sanitizedName = sanitizeInput(name);
    const sanitizedText = sanitizeInput(text);
    
    const comment = {
        name: sanitizedName,
        text: sanitizedText,
        date: new Date().toLocaleString('pt-BR')
    };
    
    comments.unshift(comment);
    saveComments();
    renderComments();
    return true;
}

// Limpar todos os comentários
function clearComments() {
    if (confirm('Tem certeza que deseja limpar todos os comentários?')) {
        comments = [];
        localStorage.removeItem('protected_comments');
        renderComments();
    }
}

// Handler do formulário com validação
document.getElementById('commentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const comment = document.getElementById('comment').value;
    
    // Adicionar com validação e sanitização
    const success = addComment(name, comment);
    
    // Limpar formulário apenas se sucesso
    if (success) {
        this.reset();
    }
});

// Adicionar listeners para prevenir ataques via eventos
document.getElementById('name').addEventListener('paste', function(e) {
    // Permitir paste mas sanitizar depois
    setTimeout(() => {
        this.value = sanitizeInput(this.value);
    }, 0);
});

document.getElementById('comment').addEventListener('paste', function(e) {
    // Permitir paste mas sanitizar depois
    setTimeout(() => {
        this.value = sanitizeInput(this.value);
    }, 0);
});

// Carregar comentários ao iniciar
loadComments();