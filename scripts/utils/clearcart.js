  document.querySelector('.js-back-home').addEventListener('click', function (event) {
    event.preventDefault(); 

    localStorage.removeItem('cart');

    window.location.href = 'index.html';
  });