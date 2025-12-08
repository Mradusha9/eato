
function addCheckoutFunctionality() {
  const checkoutBtn = document.querySelector('.btn[href="#"]');
  
  if (checkoutBtn) {
   
    const originalText = checkoutBtn.textContent;
    
  
    checkoutBtn.addEventListener('mouseenter', function() {
      this.textContent = 'Yummm';
    });
    
    checkoutBtn.addEventListener('mouseleave', function() {
      this.textContent = originalText;
    });
    
   
    checkoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Thank you for choosing Eato!');
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addCheckoutFunctionality);
} else {
  addCheckoutFunctionality();
}