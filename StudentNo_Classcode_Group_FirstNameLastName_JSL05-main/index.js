// Array of song objects. Add at least 5 songs with title, artist, and genre properties.
const songs = [
    { title: "Hooked on a Feeling", artist: "Blue Swede", genre: "Pop" },
    { title: "Moonage Daydream", artist: "David Bowie", genre: "Rock" },
    { title: "I Want You Back", artist: "The Jackson 5", genre: "Pop" },
    { title: "Spirit in the Sky", artist: "Norman Greenbaum", genre: "Rock" },
    { title: "Cherry Bomb", artist: "The Runaways", genre: "Rock" },
    { title: "Escape (The Piña Colada Song)", artist: "Rupert Holmes", genre: "Pop" },
    { title: "O-O-H Child", artist: "The Five Stairsteps", genre: "R&B" },
    { title: "Ain't No Mountain High Enough", artist: "Marvin Gaye & Tammi Terrell", genre: "R&B" },
    { title: "Come and Get Your Love", artist: "Redbone", genre: "Rock" },
    { title: "I'm Not in Love", artist: "10cc", genre: "Pop" },
    { title: "Fooled Around and Fell in Love", artist: "Elvin Bishop", genre: "Rock" },
    // Feel free to add even more songs
];

// Add the new songs by pushing to the array
const newSongs = { title: "Fooled Around and Fell in Love", artist: "Elvin Bishop", genre: "Rock" };
songs.push(newSongs);

// Object containing each Guardian's preferred genre
const guardians = {
    "Star-Lord": "Rock",
    "Gamora": "Pop",
    // Add preferences for Drax, Rocket, and Groot
};

guardians.Drax = 'Pop';
guardians.Groot = 'R&B';

console.log(guardians);
console.log(songs);

const playlistsDiv = document.getElementById('playlists');
playlistsDiv.className = 'playlists';

// Object to hold the array
const guardianSongs = {};
// Function to generate playlist based on preferred genre
function generatePlaylist(guardians, songs) {
    // Use the map() function to create playlists for each Guardian
    // Your code here

    // Lets break this down and forget about using map function for now
    // I need the gaurdian name and their genre
    // Loop through the keys in gaurdians object and get the value
    // The only direct way to loop an object is a for in loop
    for (const key in guardians) { // The key is the first key in the object
        const genre = guardians[key]; // guardians[key] is = the value of the key inside the guardings object
        // Create a new array
        guardianSongs[key] = []; // The key is set to guardian name and the value is a empty array
        console.log(guardians[key]); // Get the value at the property whose name/key is stored in key
        console.log(key);

        for (let i = 0; i < songs.length; i++) {
            if (genre === songs[i].genre) {
               guardianSongs[key].push(songs[i]); 
            }
        }
    }
    // I need the songs in the array 
    console.log(guardianSongs);
    // I need to match songs in the array by genre with each gaurdian

    // I need to create a new object within the new array containing the gaurdian name and the songs array that match their genre

    // Display the songs by using the DOM
    // I need the div in which the new divs will be created
    
    // I need to loop through each array in the object displaying the guardians name/key for the array and the songs in the array
    for (const guardian in guardianSongs) {
        const nameTitle = document.createElement('div');
        nameTitle.className = 'playlist';
        nameTitle.innerHTML = guardian;
        //song.innerHTML = guardianSongs[guardian];
        // Loop through the array of the songs for each guardian
        guardianSongs[guardian].forEach(song => {
            songsList = document.createElement('div');
            songsList.innerHTML = song.title;
            nameTitle.appendChild(songsList);
            playlistsDiv.appendChild(nameTitle);
        });
        console.log(songsList);
        
        
        console.log(typeof(nameTitle));
        

        console.log(guardianSongs[guardian]);
    }


    // guardianSongs.guardian.forEach(guardian[index] => {
    //     displaySong = document.createElement('div');
    //     displaySong.
    // });
};

// Call generatePlaylist and display the playlists for each Guardian
generatePlaylist(guardians, songs);


