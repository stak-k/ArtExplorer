function openCreateGalleryPopup(){
    document.getElementById('create-gallery-popup').style.display = 'flex';
}

function closeCreateGalleryPopup(){
    document.getElementById('create-gallery-popup').style.display = 'none';
}


function saveGallery() {
  const galleryName = document.getElementById('gallery-name-input').value.trim();

    if (galleryName === '') {  
        alert('Please enter a gallery name.');
        return;
    }

    console.log(`Attempting to save Gallery: ${galleryName}`);
}

function viewGallery(galleryId) {
    console.log(`Attempting to view Gallery with ID: ${galleryId}`);
    // Implement the logic to view the gallery based on the galleryId
}

const gallerySwiper = new Swiper('.swiper', {
  // Optional parameters
  slidesPerView: "auto",
  direction: 'horizontal',
  spaceBetween: 5,
  

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});
