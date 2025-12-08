const style = document.createElement('style');
style.textContent = `
  .heart-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 40px;
    height: 40px;
    background: white;
    border: 2px solid black;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 20px;
    transition: all 0.3s ease;
    z-index: 10;
  }
  
  .heart-btn:hover {
    transform: scale(1.1);
  }
  
  .heart-btn.liked {
    background: white;
  }
  
  .card .media {
    position: relative;
  }
`;
document.head.appendChild(style);

function addHeartButtons() {
  const cards = document.querySelectorAll('.card .media');
  
  cards.forEach(card => {
    const heartBtn = document.createElement('button');
    heartBtn.className = 'heart-btn';
    heartBtn.innerHTML = '🤍';
    heartBtn.setAttribute('aria-label', 'Like this restaurant');
    
    heartBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      if (this.classList.contains('liked')) {
        this.classList.remove('liked');
        this.innerHTML = '🤍';
      } else {
        this.classList.add('liked');
        this.innerHTML = '❤️';
      }
    });
    
    card.appendChild(heartBtn);
  });
}


if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addHeartButtons);
} else {
  addHeartButtons();
}