document.addEventListener("DOMContentLoaded", () => {

  const modal = document.getElementById("popupModal");
  const img = document.getElementById("popupImage");
  const close = document.getElementById("closePopup");

  const API_URL =
    "https://4ejpfdlz.api.sanity.io/v2023-01-01/data/query/production?query=*[_type=='popup']";

  function getSanityImageUrl(ref) {
    const match = ref.match(/image-([a-f0-9]+)-(\d+x\d+)-(\w+)/);
    if (!match) return "";

    const id = match[1];
    const size = match[2];
    const format = match[3];

    return `https://cdn.sanity.io/images/4ejpfdlz/production/${id}-${size}.${format}`;
  }

  fetch(API_URL)
    .then(res => res.json())
    .then(data => {

      const images = [];

      data.result.forEach(item => {
        item.images.forEach(imgObj => {
          const ref = imgObj.asset._ref;
          const url = getSanityImageUrl(ref);
          if (url) images.push(url);
        });
      });

      console.log("POPUP IMAGES:", images);

      if (images.length === 0) return;

      setTimeout(() => {

        const random = Math.floor(Math.random() * images.length);
        const selectedImage = images[random];

        const tempImg = new Image();
        tempImg.src = selectedImage;

        tempImg.onload = () => {
          img.src = selectedImage;

          img.onload = () => {
            img.style.display = "block";   // show image
            modal.style.display = "block"; // show popup
             close.style.display = "block";  
          };
        };

        tempImg.onerror = () => {
          console.log("Image failed to load");
        };

      }, 4000);

    })
    .catch(err => console.error("ERROR:", err));

  // Close popup
  close.onclick = () => {
    modal.style.display = "none";
  };

});