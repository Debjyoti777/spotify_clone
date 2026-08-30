let currentSong = new Audio();
let songs = [];
let currentSongIndex = 0;
let currFolder = "songs/ncs";

const songInfo = document.querySelector(".songinfo");
const songTime = document.querySelector(".songtime");
const playButton = document.querySelector("#play img");
const trackCover = document.querySelector("#trackCover");

const webImages = [
    "songs/ncs/cover.jpg",
    "songs/Diljit/cover.jpg",
    "songs/karan aujla/cover.jpg",
    "songs/Chill_(mood)/cover.jpg",
    "songs/Love_(mood)/cover.jpg",
    "songs/Uplifting_(mood)/cover.jpg"
];

const artistImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo49hki7PSb9vHOpvIzAN_ZnYNGjerE9CILbe4M6x94w&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMrNKkBY7lc0HD7fOlDuec0V5Iqo4tmiTpoQLTIQrTqg&s",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7_cbet27lxtU42SZmaDNr8UP-Yru3nPK1sTlPv-ta-A&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdpKveO8LvXfgYnsxhRUZ73gi666OkNwQCit-IDim3uw&s",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKozdm283T2IRYCtkudk819eqS7B7EtPSyCquVXNJAQg&s=10",

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi-WMHsN1ARGuv7Jm2tVjogdiV1D6RmfnEVCxlVzOTQQ&s=10"
];

const artistNames = [
    "Pritam",
    "Arijit Singh",
    "AP Dhillon",
    "Vishal & Shekhar",
    "Yo Yo Honey Singh",
    "Anirudh Ravichander"
];

function secondsToMinutesSeconds(seconds) {

    if (!Number.isFinite(seconds)) {
        return "00:00";
    }

    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = Math.floor(seconds % 60);

    return String(minutes).padStart(2, "0") + ":" +
           String(remainingSeconds).padStart(2, "0");
}

function cleanName(song) {

    return decodeURIComponent(song)
        .replace(/\.(mp3|wav|ogg)$/i, "")
        .replaceAll("_", " ");
}

async function getSongs(folder) {

    currFolder = folder;

    let response = await fetch("/" + folder + "/");
    let html = await response.text();

    let div = document.createElement("div");
    div.innerHTML = html;

    songs = [];

    let links = div.querySelectorAll("a");

    links.forEach(link => {

        let file = link.getAttribute("href");

        if (file && /\.(mp3|wav|ogg)$/i.test(file)) {

            songs.push(
                decodeURIComponent(file.split("/").pop())
            );

        }

    });

    return songs;
}

function playMusic(song) {

    if (!song) {
        return;
    }

    currentSong.src =
        "/" +
        currFolder +
        "/" +
        encodeURIComponent(song);

    songInfo.textContent = cleanName(song);

    trackCover.src = webImages[0];

    currentSong.play();

    playButton.src = "img/pause.svg";
}

function displayAlbums() {

    const playlists = [

        ["ncs", "NCS", "Popular songs"],

        ["Diljit", "Diljit Dosanjh", "Punjabi hits"],

        ["karan aujla", "Karan Aujla", "Latest hits"],

        ["Chill_(mood)", "Chill", "Relax and chill"],

        ["Love_(mood)", "Love", "Romantic songs"],

        ["Uplifting_(mood)", "Uplifting", "Feel good music"]

    ];


    const cardContainer =
        document.querySelector("#cardContainer");

    cardContainer.innerHTML = "";


    playlists.forEach((playlist, index) => {

        let card = document.createElement("article");

        card.className = "music-card";


        card.innerHTML = `

            <img src="${webImages[index]}">

            <h3>${playlist[1]}</h3>

            <p>${playlist[2]}</p>

        `;


        card.onclick = async function () {

            let songList =
                await getSongs("songs/" + playlist[0]);

            if (songList.length > 0) {

                currentSongIndex = 0;

                playMusic(songList[0]);

            }

        };


        cardContainer.appendChild(card);

    });

}

function displayArtists() {

    const artistContainer =
        document.querySelector("#artistContainer");

    artistContainer.innerHTML = "";


    artistNames.forEach((artist, index) => {

        let artistCard =
            document.createElement("article");

        artistCard.className = "artist";


        artistCard.innerHTML = `

            <img src="${artistImages[index]}">

            <h3>${artist}</h3>

            <p>Artist</p>

        `;


        artistContainer.appendChild(artistCard);

    });

}

document.querySelector("#play").onclick = function () {

    if (!currentSong.src) {
        return;
    }


    if (currentSong.paused) {

        currentSong.play();

        playButton.src = "img/pause.svg";

    } else {

        currentSong.pause();

        playButton.src = "img/play.svg";

    }

};

document.querySelector("#next").onclick = function () {

    if (currentSongIndex + 1 < songs.length) {

        currentSongIndex++;

        playMusic(songs[currentSongIndex]);

    }

};

document.querySelector("#previous").onclick = function () {

    if (currentSongIndex > 0) {

        currentSongIndex--;

        playMusic(songs[currentSongIndex]);

    }

};

currentSong.addEventListener("timeupdate", function () {

    let currentTime =
        secondsToMinutesSeconds(currentSong.currentTime);

    let duration =
        secondsToMinutesSeconds(currentSong.duration);


    songTime.textContent =
        currentTime + " / " + duration;


    if (Number.isFinite(currentSong.duration)) {

        let percentage =
            (currentSong.currentTime /
             currentSong.duration) * 100;


        document.querySelector(".circle").style.left =
            percentage + "%";

    }

});

currentSong.addEventListener("ended", function () {

    if (currentSongIndex + 1 < songs.length) {

        currentSongIndex++;

        playMusic(songs[currentSongIndex]);

    } else {

        playButton.src = "img/play.svg";

    }

});

document.querySelector(".seekbar").onclick = function (event) {

    if (!Number.isFinite(currentSong.duration)) {
        return;
    }


    let bar =
        event.currentTarget.getBoundingClientRect();


    let clickPosition =
        event.clientX - bar.left;


    let percentage =
        clickPosition / bar.width;


    currentSong.currentTime =
        percentage * currentSong.duration;

};

const volume =
    document.querySelector(".volume input");


currentSong.volume = 0.7;


volume.oninput = function () {

    currentSong.volume =
        volume.value / 100;

};

document.querySelector("#muteBtn").onclick = function () {

    if (currentSong.volume > 0) {

        currentSong.dataset.oldVolume =
            currentSong.volume;

        currentSong.volume = 0;

        volume.value = 0;

    } else {

        currentSong.volume =
            currentSong.dataset.oldVolume || 0.7;

        volume.value =
            currentSong.volume * 100;

    }

};


document.querySelector("#searchInput").oninput =
function () {

    let search =
        this.value.toLowerCase();


    document
        .querySelectorAll(".music-card")
        .forEach(card => {

            if (
                card.textContent
                    .toLowerCase()
                    .includes(search)
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

};

const librarySongs =
    document.querySelectorAll(".library-song");


librarySongs.forEach(song => {

    song.onclick = function () {

        let file =
            song.getAttribute("data-song");

        let name =
            song.querySelector("b").textContent;

        let image =
            song.querySelector("img").src;


        currentSong.src =
            "songs/bollywood/" +
            encodeURIComponent(file);


        songInfo.textContent = name;

        trackCover.src = image;


        currentSong.play();

        playButton.src =
            "img/pause.svg";

    };

});

displayAlbums();
displayArtists();