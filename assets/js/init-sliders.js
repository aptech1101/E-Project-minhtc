document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.owl-carousel').forEach(el => {
    $(el).owlCarousel({items:1, loop:true, nav:true, dots:true});
  });
});


