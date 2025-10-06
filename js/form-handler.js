// Manipulação do formulário de contato
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form-contato');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação básica
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const telefone = document.getElementById('telefone').value;
            
            if (!nome || !email || !telefone) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            // Simulação de envio (substituir por código real de backend)
            const formData = {
                nome: nome,
                email: email,
                telefone: telefone,
                procedimento: document.getElementById('procedimento').value,
                mensagem: document.getElementById('mensagem').value
            };
            
            // Aqui você faria a requisição para o backend
            console.log('Dados do formulário:', formData);
            
            // Simulação de sucesso
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            form.reset();
        });
        
        // Máscara para telefone
        const telefoneInput = document.getElementById('telefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.length <= 11) {
                    if (value.length <= 2) {
                        value = value.replace(/^(\d{0,2})/, '($1');
                    } else if (value.length <= 6) {
                        value = value.replace(/^(\d{2})(\d{0,4})/, '($1) $2');
                    } else if (value.length <= 10) {
                        value = value.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
                    } else {
                        value = value.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
                    }
                    
                    e.target.value = value;
                }
            });
        }
    }
});