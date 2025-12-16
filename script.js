// javascript para la tienda
// lo basico nomas

// cerrar el banner de promocion
document.addEventListener('DOMContentLoaded', function() {
    
    var cerrarBtn = document.querySelector('.cerrar-btn');
    var banner = document.querySelector('.barra-promo');
    
    if (cerrarBtn && banner) {
        cerrarBtn.addEventListener('click', function() {
            banner.style.display = 'none';
        });
    }
    
    // esto es para el newsletter
    var formNewsletter = document.querySelector('.newsletter-form button');
    if (formNewsletter) {
        formNewsletter.addEventListener('click', function(e) {
            e.preventDefault();
            var email = document.querySelector('.newsletter-form input');
            if (email && email.value) {
                alert('Gracias por suscribirte!');
                email.value = '';
            } else {
                alert('Pon tu email porfa');
            }
        });
    }
    
});
