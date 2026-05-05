


// const API_URL =
//   "https://4ejpfdlz.api.sanity.io/v2023-01-01/data/query/production?query=*[_type==%22gallery%22]";

// function getSanityImageUrl(ref) {
//   const match = ref.match(/image-([a-f0-9]+)-(\d+x\d+)-(\w+)/);
//   if (!match) return "";

//   const id = match[1];
//   const size = match[2];
//   const format = match[3];

//   return `https://cdn.sanity.io/images/4ejpfdlz/production/${id}-${size}.${format}`;
// }

// // Wait until DOM is ready
// document.addEventListener("DOMContentLoaded", () => {

//   fetch(API_URL)
//     .then(res => res.json())
//     .then(data => {

//       console.log("SANITY DATA:", data);

//       const gallery = document.getElementById("gallery");

//       if (!gallery) {
//         console.error("Carousel inner (#gallery) not found");
//         return;
//       }

//       let first = true;

//       data.result.forEach(item => {
//         item.images.forEach(img => {

//           const ref = img.asset._ref;
//           const imageUrl = getSanityImageUrl(ref);

//           console.log("IMAGE:", imageUrl);

//           const div = document.createElement("div");
//           div.className = first ? "carousel-item active" : "carousel-item";

//           const image = document.createElement("img");
//           image.src = imageUrl;
//           image.className = "d-block w-100";

//           div.appendChild(image);
//           gallery.appendChild(div);

//           first = false;

//         });
//       });

//     })
//     .catch(err => console.error("ERROR:", err));

// });


const API_URL =
  "https://4ejpfdlz.api.sanity.io/v2023-01-01/data/query/production?query=*[_type==%22gallery%22]";

function getSanityImageUrl(ref) {
  const match = ref.match(/image-([a-f0-9]+)-(\d+x\d+)-(\w+)/);
  if (!match) return "";

  const id = match[1];
  const size = match[2];
  const format = match[3];

  return `https://cdn.sanity.io/images/4ejpfdlz/production/${id}-${size}.${format}`;
}

// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", () => {

  fetch(API_URL)
    .then(res => res.json())
    .then(data => {

      console.log("SANITY DATA:", data);

      const gallery = document.getElementById("gallery");
      const indicators = document.getElementById("indicators"); // 👈 ADD THIS

      if (!gallery) {
        console.error("Carousel inner (#gallery) not found");
        return;
      }

      if (!indicators) {
        console.error("Indicators (#indicators) not found");
        return;
      }

      let index = 0;

      data.result.forEach(item => {
        item.images.forEach(img => {

          const ref = img.asset._ref;
          const imageUrl = getSanityImageUrl(ref);

          console.log("IMAGE:", imageUrl);

          // 🔹 SLIDE
          const div = document.createElement("div");
          div.className = index === 0 ? "carousel-item active" : "carousel-item";

          const image = document.createElement("img");
          image.src = imageUrl;
          image.className = "d-block w-100";

          div.appendChild(image);
          gallery.appendChild(div);

          // 🔹 INDICATOR (FIXES YOUR ERROR)
          const btn = document.createElement("button");
          btn.type = "button";
          btn.setAttribute("data-bs-target", "#myCarousel");
          btn.setAttribute("data-bs-slide-to", index);

          if (index === 0) btn.classList.add("active");

          indicators.appendChild(btn);

          index++;

        });
      });

      console.log("TOTAL IMAGES:", index);

    })
    .catch(err => console.error("ERROR:", err));

});