jQuery(document).ready(function($){
    /**
     * Mobile navigation toggle
     * @param {mixed} event
     */
    
        

    const toggleMenu = (event) => {
        event.preventDefault();
        $('.js-menu-toggle').toggleClass('open');
        $('body').toggleClass('menu-open');
        // $('.header__navigation').fadeToggle();
    };

    $('.js-menu-toggle').on('click', toggleMenu);


    let i = 0;
    setInterval(function(){

     $('.slide.slide-'+i).siblings().fadeOut();
     $('.slide.slide-'+i).fadeIn();

     i++;
     if(i == 4){
         i = 0;
     }
    }, 2000);

    // replaced bxSlider with Owl via global init-sliders.js

    if( $('#banner-slider .banner-slides .slide').length > 1 ){

        // replaced bxSlider with Owl via global init-sliders.js
    }

    $('.mobile-menu-drawer').on('click', '.menu-item-has-children', function(){
        $(this).toggleClass('active');
    });

});