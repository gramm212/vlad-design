const filters = [...document.querySelectorAll('[data-filter]')];
if (filters.length) {
  const work = document.querySelector('#work');
  const cards = [...document.querySelectorAll('[data-category]')];
  function syncFilter(scrollToWork = false) {
    const hash = location.hash.toLowerCase();
    const active = filters.find(link => link.getAttribute('href') === hash) || filters[0];
    const category = active.dataset.filter;
    filters.forEach(link => {
      if (link === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    let count = 0;
    cards.forEach(card => {
      card.hidden = category !== 'All' && !card.dataset.category.split('|').includes(category);
      if (!card.hidden) count++;
    });
    document.querySelector('#count').textContent = count + ' ' + (count === 1 ? 'project' : 'projects');
    document.querySelector('#no-results').hidden = !!count;
    if (scrollToWork && category !== 'All') work.scrollIntoView({behavior: 'instant', block: 'start'});
  }
  window.addEventListener('hashchange', () => syncFilter(true));
  syncFilter(true);
}
const dialog=document.querySelector('#lightbox');if(dialog){document.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{dialog.querySelector('img').src=button.dataset.image;dialog.showModal()}));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});}
