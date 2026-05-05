// const swiper = new Swiper(".vasudevSwiper", {
//     loop: true,
//     autoplay: {
//       delay: 2500,
//       disableOnInteraction: false,
//     },

//     spaceBetween: 20,

//     breakpoints: {
//       320: {
//         slidesPerView: 1,   // 📱 mobile = 1 card
//       },
//       768: {
//         slidesPerView: 1,   // 📱 tablet = 1 card
//       },
//       1024: {
//         slidesPerView: 4,   // 💻 desktop = row cards
//       }
//     }
//   });


document.addEventListener("DOMContentLoaded", function () {

  const swiper = new Swiper(".vasudevSwiper", {
    loop: true,

    // ⏱ autoplay every 2 seconds
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },

    spaceBetween: 20,

    // 📱 responsive layout
    breakpoints: {
      320: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 1,
      },
      1024: {
        slidesPerView: 4,
      }
    }
  });

});