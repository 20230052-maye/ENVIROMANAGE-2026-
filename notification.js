    // Mark notifications as read when clicked
    const notifications = document.querySelectorAll('.notification-card.unread');
    notifications.forEach(card => {
      card.addEventListener('click', () => {
        card.classList.remove('unread');
      });
    });