// js para la pagina de producto

document.addEventListener('DOMContentLoaded', function() {
    
    // cambiar imagen principal al hacer clic en miniaturas
    var thumbs = document.querySelectorAll('.thumb');
    var imgPrincipal = document.getElementById('imgPrincipal');
    
    thumbs.forEach(function(thumb) {
        thumb.addEventListener('click', function() {
            // quitar active de todos
            thumbs.forEach(function(t) {
                t.classList.remove('active');
            });
            // agregar al clickeado
            this.classList.add('active');
            // cambiar imagen
            var nuevaImg = this.querySelector('img').src;
            imgPrincipal.src = nuevaImg;
        });
    });
    
    // selector de color
    var colorBtns = document.querySelectorAll('.color-btn');
    colorBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            colorBtns.forEach(function(b) {
                b.classList.remove('active');
                b.textContent = '';
            });
            this.classList.add('active');
            this.textContent = '✓';
        });
    });
    
    // selector de talla
    var tallaBtns = document.querySelectorAll('.talla-btn');
    tallaBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            tallaBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // cantidad
    var menos = document.querySelector('.menos');
    var mas = document.querySelector('.mas');
    var qty = document.getElementById('qty');
    
    if (menos && mas && qty) {
        menos.addEventListener('click', function() {
            var num = parseInt(qty.textContent);
            if (num > 1) {
                qty.textContent = num - 1;
            }
        });
        
        mas.addEventListener('click', function() {
            var num = parseInt(qty.textContent);
            qty.textContent = num + 1;
        });
    }
    
    // agregar al carrito
    var btnAgregar = document.querySelector('.btn-agregar');
    if (btnAgregar) {
        btnAgregar.addEventListener('click', function() {
            var cantidad = qty ? qty.textContent : 1;
            var talla = document.querySelector('.talla-btn.active');
            talla = talla ? talla.textContent : 'no seleccionada';
            
            alert('Agregado al carrito!\nCantidad: ' + cantidad + '\nTalla: ' + talla);
        });
    }
    
    // tabs (solo visual por ahora)
    var tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            tabBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
});
