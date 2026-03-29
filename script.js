document.addEventListener('DOMContentLoaded', function () {

    const PRECO_UNITARIO = 14.90;
    let quantidade = 1;

    window.alterarQuantidade = function (valor) {
        quantidade = Math.max(1, quantidade + valor);

        const inputQuantidade = document.getElementById('input-quantidade');
        if (inputQuantidade) inputQuantidade.value = quantidade;

        atualizarInterface();
    }

    function atualizarInterface() {
        const total = (quantidade * PRECO_UNITARIO).toFixed(2).replace('.', ',');
        const precoTotal = document.getElementById('preco-total');
        const contadorCarrinho = document.getElementById('contador-carrinho');

        if (precoTotal) precoTotal.innerText = `R$ ${total}`;

        if (contadorCarrinho) {
            contadorCarrinho.innerText = quantidade;

            contadorCarrinho.classList.remove('animar-carrinho');
            void contadorCarrinho.offsetWidth;
            contadorCarrinho.classList.add('animar-carrinho');
        }
    }

    window.abrirCheckout = function () {
        const drawer = document.getElementById('checkout');

        if (drawer) {
            drawer.classList.remove('hidden');

            drawer.offsetHeight;

            const conteudo = drawer.querySelector('.conteudo-drawer');
            conteudo.classList.add('animar-abrir');

            document.body.classList.add('checkout-aberto');
        }
    }

    window.fecharCheckout = function () {
        const drawer = document.getElementById('checkout');

        if (drawer) {
            const conteudo = drawer.querySelector('.conteudo-drawer');

            conteudo.classList.remove('animar-abrir');
            conteudo.classList.add('animar-fechar');

            setTimeout(() => {
                drawer.classList.add('hidden');
                conteudo.classList.remove('animar-fechar');
            }, 300);

            document.body.classList.remove('checkout-aberto');
        }
    }

    const formularioPedido = document.getElementById('formulario-pedido');

    if (formularioPedido) {
        formularioPedido.addEventListener('submit', function (e) {
            e.preventDefault();

            const nome = document.getElementById('input-nome').value;
            const sobrenome = document.getElementById('input-sobrenome').value;
            const localEntrega = document.getElementById('local-entrega').value;

            const totalTexto = (quantidade * PRECO_UNITARIO).toFixed(2).replace('.', ',');

            const mensagem = `🧁 *NOVO PEDIDO - BOLO DE POTE* \n\n` +
                `👤 *Cliente:* ${nome} ${sobrenome}\n` +
                `📍 *Local de Retirada:* ${localEntrega}\n` +
                `🛍️ *Produto:* Chocolate Belga com Ninho\n` +
                `🔢 *Quantidade:* ${quantidade}\n` +
                `💰 *Total:* R$ ${totalTexto}`;

            const numeroWhatsApp = "5542988638271";
            const link = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

            window.location.href = link;
        });
    }

    window.onclick = function (e) {
        const drawer = document.getElementById('checkout');
        if (e.target == drawer) fecharCheckout();
    }
});