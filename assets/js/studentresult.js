


// async function fetchStudentResults() {
//   try {
//     const res = await fetch(
//       "https://4ejpfdlz.api.sanity.io/v2023-01-01/data/query/production?query=*[_type==\"studentResult\"]"
//     );

//     const data = await res.json();
//     renderResults(data.result);

//   } catch (err) {
//     console.error("Error fetching results:", err);
//   }
// }

// // 🔥 Image URL helper (fixed)
// function urlFor(ref) {
//   if (!ref?.asset?._ref) return "";

//   const projectId = "4ejpfdlz";
//   const dataset = "production";

//   const imageRef = ref.asset._ref
//     .replace("image-", "")
//     .replace(/-(jpg|webp|png|jpeg|avif|gif).*/, "");

//   return `https://cdn.sanity.io/images/${projectId}/${dataset}/${imageRef}.jpg`;
// }

// // 🔥 Render Swiper cards (NO CSS CHANGE)
// function renderResults(results) {
//   const container = document.getElementById("resultsWrapper");

//   let html = "";

//   results.forEach((student, index) => {
//     html += `
//       <div class="swiper-slide">
//         <div class="card vasudevstudentresult-card">

//           <img src="${urlFor(student.studentImage)}" />

//           <div class="card-body vasu-center">
//             <h3 class="text-center fs-5 fw-bold">
//               ${student.name || "Student"}
//             </h3>

//             <p class="text-center fs-5">
//               ${student.classOrExam || ""}
//             </p>

//             <button class="btn btn-vasu-orange">
//               ${student.score || "0%"}
//             </button>
//           </div>

//         </div>
//       </div>
//     `;
//   });

//   container.innerHTML = html;

//   // 🔥 IMPORTANT: re-init swiper after render
//   new Swiper(".vasudevSwiper", {
//     slidesPerView: 1,
//     spaceBetween: 20,
//     loop: true,
//     breakpoints: {
//       768: { slidesPerView: 2 },
//       992: { slidesPerView: 3 }
//     }
//   });
// }

// // 🚀 INIT
// fetchStudentResults();


async function fetchStudentResults() {
  try {
    const res = await fetch(
      "https://4ejpfdlz.api.sanity.io/v2023-01-01/data/query/production?query=*[_type==\"studentResult\"]"
    );

    const data = await res.json();
    renderResults(data.result);

  } catch (err) {
    console.error("Error fetching results:", err);
  }
}

// image helper
function urlFor(ref) {
  if (!ref?.asset?._ref) return "";

  const projectId = "4ejpfdlz";
  const dataset = "production";

  const imageRef = ref.asset._ref
    .replace("image-", "")
    .replace(/-(jpg|webp|png|jpeg|avif|gif).*/, "");

  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${imageRef}.jpg`;
}

// render + init swiper
function renderResults(results) {
  const container = document.getElementById("resultsWrapper");

  container.innerHTML = results.map(student => `
    <div class="swiper-slide">
      <div class="card vasudevstudentresult-card">

        <img src="${urlFor(student.studentImage)}" />

        <div class="card-body vasu-center">
         <h3 class="text-center fs-5 fw-bold">${student.name || "Student"}</h3>
          <p>${student.classOrExam || ""}</p>

          <button class="btn btn-vasu-orange">
            ${student.score || "0%"}
          </button>
        </div>

      </div>
    </div>
  `).join("");

  // destroy old swiper if exists (IMPORTANT FIX)
  if (window.resultSwiper) {
    window.resultSwiper.destroy(true, true);
  }

  // init swiper
  window.resultSwiper = new Swiper(".vasudevSwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false
    },
    breakpoints: {
      768: { slidesPerView: 2 },
      992: { slidesPerView: 3 }
    }
  });
}

// init
fetchStudentResults();