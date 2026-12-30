// Back button: return to the page the visitor came from on this site.
// If they arrived some other way, the link's own address is used.
const back = document.querySelector('.back');
if (back) {
  back.addEventListener('click', (event) => {
    if (document.referrer.startsWith(location.origin + '/') && history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });
}
