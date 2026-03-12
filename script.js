$(document).ready(function(){
    $(window).scroll(function(){
        if(this.scrollY > 150) {
            $('.navbar').addClass("sticky");
            $('.blur-box').addClass("hidden");
            $('.pf-img').addClass("hidden");
        }else{
            $('.navbar').removeClass("sticky");
            $('.blur-box').removeClass("hidden");
            $('.pf-img').removeClass("hidden");
        }
        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        }else{
            $('.scroll-up-btn').removeClass("show");
        }
    });

    // slide-up script
    $('.scroll-up-btn').click(function(){
        $('html').animate({scrollTop: 0});
    });

    // toggle menu/navbar script
    $('.menu-btn').click(function(){
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");

        $('.blur-box').toggle();
    });

    // tpying animation script
    // var typed = new Typed(".typing", {
    //     strings: ["Software Developer", "Game Developer", "Web Designer"],
    //     typeSpeed: 100,
    //     backSpeed: 60,
    //     loop: true
    // })

    // owl carousel script
    // $(document).ready(function(){
    $('.carousel').owlCarousel({
        margin:20,
        loop:true,
        stagePadding: 90,
        autoplayTimeout:2000,
        autoplayHoverPause:true,
        responsive:{
            0:{
                items:1,
                nav:false
            },
            600:{
                items:1,
                nav:false
            },
            1000:{
                items:3,
                nav:false
            }
        }
    });
});