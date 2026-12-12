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
