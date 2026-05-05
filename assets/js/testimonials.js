
// function getSanityImageUrl(ref) {
//   const match = ref.match(/image-([a-f0-9]+)-(\d+x\d+)-(\w+)/);
//   if (!match) return "";

//   const id = match[1];
//   const size = match[2];
//   const format = match[3];

//   return `https://cdn.sanity.io/images/4ejpfdlz/production/${id}-${size}.${format}`;
// }

// async function fetchTestimonials() {
//   try {
//     const url =
//       'https://4ejpfdlz.api.sanity.io/v2023-01-01/data/query/production?query=*[_type=="testimonial"]';

//     const res = await fetch(url);
//     const data = await res.json();

//     const formatted = data.result.map((item) => ({
//       name: item.name,
//       type: item.type,
//       description: item.description,
//       imageUrl: item.image?.asset?._ref
//         ? getSanityImageUrl(item.image.asset._ref)
//         : ""
//     }));

//     console.log("🔥 Testimonials Data:");
//     console.log(formatted);

//   } catch (error) {
//     console.error("❌ Error fetching testimonials:", error);
//   }
// }

// fetchTestimonials();

function getSanityImageUrl(ref) {
  const match = ref.match(/image-([a-f0-9]+)-(\d+x\d+)-(\w+)/);
  if (!match) return "";

  const id = match[1];
  const size = match[2];
  const format = match[3];

  return `https://cdn.sanity.io/images/4ejpfdlz/production/${id}-${size}.${format}`;
}

async function loadTestimonials() {
  try {
    const url =
      'https://4ejpfdlz.api.sanity.io/v2023-01-01/data/query/production?query=*[_type=="testimonial"]';

    const res = await fetch(url);
    const data = await res.json();

    const container = document.getElementById("testimonial-wrapper");

    container.innerHTML = data.result.map((item) => {
      const imageUrl = item.image?.asset?._ref
        ? getSanityImageUrl(item.image.asset._ref)
        : "assets/img/testimonials/default.jpg";

      return `
        <div class="swiper-slide">
          <div class="testimonial-wrap">
            <div class="testimonial-item">

              <img src="${imageUrl}" class="testimonial-img" alt="${item.name}">

              <h3>${item.name}</h3>
              <h4>${item.type}</h4>

              <div class="stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
              </div>

              <p>
                <i class="bi bi-quote quote-icon-left"></i>
                <span>${item.description}</span>
                <i class="bi bi-quote quote-icon-right"></i>
              </p>

            </div>
          </div>
        </div>
      `;
    }).join("");

    console.log("✅ Testimonials Loaded");

    // Re-init Swiper after dynamic content
    new Swiper(".init-swiper", {
      loop: true,
      speed: 600,
      autoplay: {
        delay: 5000
      },
      slidesPerView: "auto",
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 40 },
        1200: { slidesPerView: 2, spaceBetween: 20 }
      }
    });

  } catch (error) {
    console.error("❌ Error loading testimonials:", error);
  }
}

loadTestimonials();