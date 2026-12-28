// Shows the approved reviews listed in reviews.json.
{
  const file = document.currentScript.dataset.file;
  fetch(file).then(r => r.json()).then(data => {
    const button = document.getElementById('review-link');
    if (button && /^https:\/\//.test(data.form_link || '')) {
      button.href = data.form_link;
      button.target = '_blank';
      button.rel = 'noopener noreferrer';
      button.textContent = 'Leave a review';
    }
    const list = data.reviews || [];
    if (!list.length) return;
    for (const box of document.querySelectorAll('[data-reviews]')) {
      const max = box.dataset.reviews === 'all' ? list.length : Number(box.dataset.reviews);
      box.replaceChildren(...list.slice(0, max).map(item => {
        const fig = document.createElement('figure');
        const quote = document.createElement('blockquote');
        const who = document.createElement('figcaption');
        const name = document.createElement('strong');
        quote.textContent = item.text;
        name.textContent = item.name;
        who.append(name, document.createElement('br'), [item.area, item.date].filter(Boolean).join(', '));
        fig.append(quote, who);
        return fig;
      }));
      box.closest('section').hidden = false;
    }
  }).catch(() => {}); // If the list cannot load, the page keeps its default text.
}
