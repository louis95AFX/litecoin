document.addEventListener('DOMContentLoaded', () => {
  const tradeForm = document.getElementById('tradeForm');

  tradeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const asset = document.getElementById('asset').value;

      // Success message including the asset choice
      alert(`Welcome, ${name}! Your account has been created. You can now deposit ${asset} to begin your first investment cycle.`);
      
      tradeForm.reset();
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          document.querySelector(this.getAttribute('href')).scrollIntoView({
              behavior: 'smooth'
          });
      });
  });
});