async function searchArtworks(){
  const searchTerm = document.getElementById('search-input').value.trim();

  const resultContainer = document.getElementById('art-results'); /// clear
  resultContainer.innerHTML =' ';

  if (!searchTerm) {
    alert('Please enter a Search Term.');
    return;
  }

  
  await fetch (`/api/artworks?q=${encodeURIComponent(searchTerm)}`)
  .then((result) => result.json())
  .then((resultJson) => {
      console.log(`Result from MET`, resultJson);

      resultJson.forEach((artwork) => {
    addArtWorkCard(
      artwork.primaryImageSmall,
      artwork.title,
      artwork.artistDisplayName,
      'The MET'
    );
                                    });  
    });
  
  }

  function addArtWorkCard(imageURL, title, artist, museum){
    const resultContainer = document.getElementById('art-results');

    const artworkCard = document.createElement('div');
      artworkCard.className = 'artwork-card';

    const artworkImg = document.createElement('img');
      artworkImg.src = imageURL;
      artworkImg.width = 300;

    const artworkTitle = document.createElement('h3');
      artworkTitle.textContent = title;

    const artworkArtist = document.createElement('p');
      artworkArtist.textContent = artist;

    const artworkMuseum = document.createElement('p');
      artworkMuseum.textContent = museum;

    artworkCard.appendChild(artworkImg);
    artworkCard.appendChild(artworkTitle);
    artworkCard.appendChild(artworkArtist);
    artworkCard.appendChild(artworkMuseum);

    resultContainer.appendChild(artworkCard);


  }
















