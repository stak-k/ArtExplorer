const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/explore.html', { root: __dirname });
});

// API endpoint to fetch artworks from the MET API based on a search term//
app.get('/api/artworks', async (req, res) => {
  const searchTerm = req.query.q;
  
  if (!searchTerm) {
    return res.status(400).json({ error: 'Search term is required' });
  }
  console.log(`Searching for artworks with term from MET: ${searchTerm}`);

 const apiUrl = `https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&medium=Paintings&q=${encodeURIComponent(searchTerm)}`;

 try {
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      res.status(502).json({ error: 'Failed to fetch artworks from MET API' });
      return;
    }

    const data = await response.json();
    
    if (!data.objectIDs || data.objectIDs.length === 0) {
      res.status(404).json({ error: 'No artworks found for the given search term' });
      return;
    }
    
    const objectIDs = data.objectIDs.slice(0, 40);
    const artworks = [];

    for (const objectID of objectIDs) {
    const artworksResponse = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`);

    if (!artworksResponse.ok) {
      continue; // Skip this objectID if the fetch fails
    }

    const artworkData = await artworksResponse.json();

    if (artworkData.primaryImageSmall) {
        artworks.push(artworkData);
  }
    }
    res.json(artworks);
  }
    catch (error) {
      console.error('Error fetching artworks:', error);
      res.status(500).json({ error: 'error' });
  }
} );

// API endpoint to fetch artworks from the Chicago API based on a search term//

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});


