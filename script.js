    const buttons = document.querySelectorAll('.book button');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        alert('أخترت الكتاب الصحيح');
      });
    });