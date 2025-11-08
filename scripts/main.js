// Basic interactivity for quiz and contact form
document.addEventListener('DOMContentLoaded', function(){
  // Quiz buttons
  document.querySelectorAll('#choices button').forEach(btn=>{
    btn.addEventListener('click', function(){
      const correct = this.dataset.correct === 'true';
      const r = document.getElementById('result');
      if(correct){ r.textContent = 'Correct! 🎉'; }
      else{ r.textContent = 'Not quite — try again.'; }
    });
  });

  // Contact form (client-side only)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      document.getElementById('status').textContent = 'Thanks — message sent (client-side demo).';
      form.reset();
    });
  }
});