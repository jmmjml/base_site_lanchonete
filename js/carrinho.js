function abrirCarrinho() {
            alert('Carrinho de compras - Em desenvolvimento!');
            // Aqui você pode implementar a lógica do carrinho
        }
// Função para aumentar contador
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('increase-btn')) {
                const counterValue = e.target.previousElementSibling;
                const currentValue = parseInt(counterValue.textContent);
                const maxValue = parseInt(counterValue.dataset.max) || 4;
                
                if (currentValue < maxValue) {
                    counterValue.textContent = currentValue + 1;
                    
                    // Marcar checkbox
                    const checkbox = e.target.closest('.ingredient-item').querySelector('input[type="checkbox"]');
                    checkbox.checked = true;
                }
            }
            
            // Função para diminuir contador
            if (e.target.classList.contains('decrease-btn')) {
                const counterValue = e.target.nextElementSibling;
                const currentValue = parseInt(counterValue.textContent);
                const minValue = parseInt(counterValue.dataset.min) || 0;
                
                if (currentValue > minValue) {
                    counterValue.textContent = currentValue - 1;
                    
                    // Desmarcar checkbox se chegar a 0
                    if (currentValue - 1 === 0) {
                        const checkbox = e.target.closest('.ingredient-item').querySelector('input[type="checkbox"]');
                        checkbox.checked = false;
                    }
                }
            }
        });

        // Sincronizar checkbox com contador
        document.addEventListener('change', function(e) {
            if (e.target.type === 'checkbox' && e.target.closest('.ingredient-item')) {
                const counterValue = e.target.closest('.ingredient-item').querySelector('.counter-value');
                if (counterValue) {
                    if (!e.target.checked) {
                        counterValue.textContent = '0';
                    } else if (counterValue.textContent === '0') {
                        counterValue.textContent = '1';
                    }
                }
            }
        });