// js para la pagina de categorias

document.addEventListener('DOMContentLoaded', function() {
    
    // filtro de colores
    var colorBtns = document.querySelectorAll('.colores-filtro button');
    colorBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // si ya esta activo lo desactiva, sino lo activa
            if (this.classList.contains('active')) {
                this.classList.remove('active');
                this.textContent = '';
            } else {
                this.classList.add('active');
                this.textContent = '✓';
            }
        });
    });
    
    // filtro de tallas
    var tallaBtns = document.querySelectorAll('.tallas-filtro button');
    tallaBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
    
    // paginacion
    var pagBtns = document.querySelectorAll('.pag-numeros button');
    pagBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            pagBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // boton aplicar filtro
    var btnAplicar = document.querySelector('.btn-aplicar');
    if (btnAplicar) {
        btnAplicar.addEventListener('click', function() {
            // obtener filtros activos
            var coloresActivos = document.querySelectorAll('.colores-filtro button.active').length;
            var tallasActivas = document.querySelectorAll('.tallas-filtro button.active').length;
            
            alert('Filtros aplicados!\nColores: ' + coloresActivos + '\nTallas: ' + tallasActivas);
        });
    }
    
});
