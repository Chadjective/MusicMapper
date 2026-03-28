import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const NODES = [
  {
    id: "john-lennon",
    name: "John Lennon",
    origin: "Liverpool, England",
    genres: ["Rock", "Pop", "Experimental"],
    groups: ["The Beatles", "Plastic Ono Band", "The Quarrymen", "The Dirty Mac"],
    wikipedia_url: "https://en.wikipedia.org/wiki/John_Lennon",
    description: "Founding member of The Beatles. Solo career defined by raw confessional songwriting and political activism. Pioneered avant-garde rock with Yoko Ono.",
    cluster: "beatles",
  },
  {
    id: "paul-mccartney",
    name: "Paul McCartney",
    origin: "Liverpool, England",
    genres: ["Rock", "Pop", "Classical", "Electronic"],
    groups: ["The Beatles", "Wings", "The Quarrymen", "The Fireman"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Paul_McCartney",
    description: "Founding member of The Beatles. Most commercially successful solo Beatle, fronting Wings and releasing decades of solo work spanning pop, rock, and classical.",
    cluster: "beatles",
  },
  {
    id: "george-harrison",
    name: "George Harrison",
    origin: "Liverpool, England",
    genres: ["Rock", "Indian Classical", "Folk Rock", "Pop"],
    groups: ["The Beatles", "Traveling Wilburys", "The Quarrymen"],
    wikipedia_url: "https://en.wikipedia.org/wiki/George_Harrison",
    description: "Lead guitarist of The Beatles. Pioneered Indian music in Western rock, organized the Concert for Bangladesh, and co-founded the Traveling Wilburys.",
    cluster: "beatles",
  },
  {
    id: "ringo-starr",
    name: "Ringo Starr",
    origin: "Liverpool, England",
    genres: ["Rock", "Pop", "Country"],
    groups: ["The Beatles", "Rory Storm and the Hurricanes", "Ringo Starr & His All-Starr Band"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Ringo_Starr",
    description: "Drummer of The Beatles. Solo career featured collaborations with all three fellow Beatles. Founded the All-Starr Band touring collective in 1989.",
    cluster: "beatles",
  },
  {
    id: "george-martin",
    name: "George Martin",
    origin: "London, England",
    genres: ["Rock", "Pop", "Classical"],
    groups: [],
    wikipedia_url: "https://en.wikipedia.org/wiki/George_Martin",
    description: "The 'Fifth Beatle' — produced virtually all Beatles recordings. His classical arranging and studio innovation shaped the band's sound from Please Please Me to Abbey Road.",
    cluster: "uk",
  },
  {
    id: "phil-spector",
    name: "Phil Spector",
    origin: "Los Angeles, CA",
    genres: ["Pop", "Rock and Roll", "R&B"],
    groups: [],
    wikipedia_url: "https://en.wikipedia.org/wiki/Phil_Spector",
    description: "Legendary Wall of Sound producer. Produced Let It Be, plus major solo albums for Lennon (Imagine, Plastic Ono Band) and Harrison (All Things Must Pass).",
    cluster: "american",
  },
  {
    id: "eric-clapton",
    name: "Eric Clapton",
    origin: "Surrey, England",
    genres: ["Blues", "Rock", "Blues Rock"],
    groups: ["Cream", "The Yardbirds", "Blind Faith", "Derek and the Dominos", "The Dirty Mac"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Eric_Clapton",
    description: "Guitar legend who played on 'While My Guitar Gently Weeps' and collaborated extensively with Harrison. Musical director for Concert for George.",
    cluster: "uk",
  },
  {
    id: "jeff-lynne",
    name: "Jeff Lynne",
    origin: "Birmingham, England",
    genres: ["Rock", "Pop"],
    groups: ["Electric Light Orchestra", "Traveling Wilburys", "The Move"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Jeff_Lynne",
    description: "ELO frontman and super-producer. Co-produced Beatles' 'Free as a Bird' and 'Now and Then'. Traveling Wilburys co-founder with Harrison.",
    cluster: "wilburys",
  },
  {
    id: "bob-dylan",
    name: "Bob Dylan",
    origin: "Duluth, Minnesota",
    genres: ["Folk", "Rock", "Blues"],
    groups: ["Traveling Wilburys"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Bob_Dylan",
    description: "Nobel Prize-winning songwriter. Co-founded the Traveling Wilburys with Harrison. Performed at the Concert for Bangladesh. Co-wrote songs with Harrison.",
    cluster: "wilburys",
  },
  {
    id: "tom-petty",
    name: "Tom Petty",
    origin: "Gainesville, Florida",
    genres: ["Rock", "Heartland Rock", "Roots Rock"],
    groups: ["Tom Petty and the Heartbreakers", "Traveling Wilburys"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Tom_Petty",
    description: "Heartland rock icon and Traveling Wilburys member. Jeff Lynne produced his breakthrough solo album Full Moon Fever.",
    cluster: "wilburys",
  },
  {
    id: "roy-orbison",
    name: "Roy Orbison",
    origin: "Vernon, Texas",
    genres: ["Rock", "Pop", "Rockabilly"],
    groups: ["Traveling Wilburys"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Roy_Orbison",
    description: "Rock and roll pioneer with operatic vocals. Touring with The Beatles in 1963 cemented a friendship with Harrison that led to the Traveling Wilburys.",
    cluster: "wilburys",
  },
  {
    id: "billy-preston",
    name: "Billy Preston",
    origin: "Houston, TX / Los Angeles, CA",
    genres: ["R&B", "Soul", "Funk", "Gospel"],
    groups: ["Plastic Ono Band", "Ringo Starr & His All-Starr Band"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Billy_Preston",
    description: "The other 'Fifth Beatle' — only outside musician credited on a Beatles single ('Get Back'). Keyboardist on Let It Be and Abbey Road sessions.",
    cluster: "american",
  },
  {
    id: "klaus-voormann",
    name: "Klaus Voormann",
    origin: "Berlin, Germany",
    genres: ["Rock", "Pop"],
    groups: ["Plastic Ono Band", "Manfred Mann"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Klaus_Voormann",
    description: "Hamburg-era friend of The Beatles. Designed the Revolver album cover. Premier session bassist on Lennon's, Harrison's, and Starr's solo albums.",
    cluster: "uk",
  },
  {
    id: "elton-john",
    name: "Elton John",
    origin: "London, England",
    genres: ["Pop", "Rock", "Glam Rock"],
    groups: [],
    wikipedia_url: "https://en.wikipedia.org/wiki/Elton_John",
    description: "Pop-rock icon who duetted with Lennon on 'Whatever Gets You Thru the Night' and performed at Lennon's final major live concert at MSG in 1974.",
    cluster: "uk",
  },
  {
    id: "ravi-shankar",
    name: "Ravi Shankar",
    origin: "Varanasi, India",
    genres: ["Indian Classical", "World"],
    groups: [],
    wikipedia_url: "https://en.wikipedia.org/wiki/Ravi_Shankar",
    description: "Sitar master who taught George Harrison and brought Indian classical music to Western audiences. Co-organized the Concert for Bangladesh.",
    cluster: "international",
  },
  {
    id: "yoko-ono",
    name: "Yoko Ono",
    origin: "Tokyo, Japan",
    genres: ["Avant-garde", "Experimental", "Rock"],
    groups: ["Plastic Ono Band"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Yoko_Ono",
    description: "Avant-garde artist and musician. Creative partner and wife of John Lennon. Co-founded the Plastic Ono Band and co-produced Double Fantasy.",
    cluster: "lennon-circle",
  },
  {
    id: "harry-nilsson",
    name: "Harry Nilsson",
    origin: "Brooklyn, New York",
    genres: ["Rock", "Pop"],
    groups: [],
    wikipedia_url: "https://en.wikipedia.org/wiki/Harry_Nilsson",
    description: "Songwriter's songwriter beloved by all four Beatles. Lennon produced his album Pussy Cats. Close friend of both Lennon and Starr.",
    cluster: "american",
  },
  {
    id: "stevie-wonder",
    name: "Stevie Wonder",
    origin: "Saginaw, Michigan",
    genres: ["Soul", "R&B", "Pop", "Funk"],
    groups: [],
    wikipedia_url: "https://en.wikipedia.org/wiki/Stevie_Wonder",
    description: "Motown legend who recorded 'Ebony and Ivory' with McCartney and jammed with both Lennon and McCartney in a legendary 1974 LA session.",
    cluster: "american",
  },
  {
    id: "michael-jackson",
    name: "Michael Jackson",
    origin: "Gary, Indiana",
    genres: ["Pop", "R&B", "Soul", "Disco"],
    groups: ["The Jackson 5"],
    wikipedia_url: "https://en.wikipedia.org/wiki/Michael_Jackson",
    description: "King of Pop who collaborated with McCartney on 'Say Say Say' and 'The Girl Is Mine', then controversially purchased the Beatles song catalog.",
    cluster: "american",
  },
];

const EDGES = [
  // ─── BEATLES INTERNAL ───
  {
    artist_a: "john-lennon",
    artist_b: "paul-mccartney",
    tracks: [
      { track_name: "All Beatles recordings", album_name: "Lennon–McCartney Partnership", year: 1963, role: "songwriting partnership", source_url: "https://en.wikipedia.org/wiki/Lennon%E2%80%93McCartney" },
      { track_name: "I'm the Greatest", album_name: "Ringo", year: 1973, role: "co-performer", source_url: "https://en.wikipedia.org/wiki/Ringo_(album)" },
      { track_name: "A Toot and a Snore in '74", album_name: "Jam Session", year: 1974, role: "co-performer", source_url: "https://en.wikipedia.org/wiki/A_Toot_and_a_Snore_in_%2774" },
    ],
    weight: 5,
  },
  {
    artist_a: "john-lennon",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "All Beatles recordings", album_name: "The Beatles", year: 1963, role: "bandmates", source_url: "https://en.wikipedia.org/wiki/The_Beatles" },
      { track_name: "How Do You Sleep?", album_name: "Imagine", year: 1971, role: "instrumentalist", source_url: "https://en.wikipedia.org/wiki/Imagine_(John_Lennon_album)" },
    ],
    weight: 5,
  },
  {
    artist_a: "john-lennon",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "All Beatles recordings", album_name: "The Beatles", year: 1963, role: "bandmates", source_url: "https://en.wikipedia.org/wiki/The_Beatles" },
      { track_name: "I'm the Greatest", album_name: "Ringo", year: 1973, role: "songwriter/performer", source_url: "https://en.wikipedia.org/wiki/Ringo_(album)" },
      { track_name: "Goodnight Vienna", album_name: "Goodnight Vienna", year: 1974, role: "songwriter", source_url: "https://en.wikipedia.org/wiki/Goodnight_Vienna" },
    ],
    weight: 5,
  },
  {
    artist_a: "paul-mccartney",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "All Beatles recordings", album_name: "The Beatles", year: 1963, role: "bandmates", source_url: "https://en.wikipedia.org/wiki/The_Beatles" },
    ],
    weight: 5,
  },
  {
    artist_a: "paul-mccartney",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "All Beatles recordings", album_name: "The Beatles", year: 1963, role: "bandmates", source_url: "https://en.wikipedia.org/wiki/The_Beatles" },
      { track_name: "Six O'Clock", album_name: "Ringo", year: 1973, role: "songwriter/performer", source_url: "https://en.wikipedia.org/wiki/Ringo_(album)" },
      { track_name: "Stop and Smell the Roses", album_name: "Stop and Smell the Roses", year: 1981, role: "producer/performer", source_url: "https://en.wikipedia.org/wiki/Stop_and_Smell_the_Roses" },
    ],
    weight: 5,
  },
  {
    artist_a: "george-harrison",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "All Beatles recordings", album_name: "The Beatles", year: 1963, role: "bandmates", source_url: "https://en.wikipedia.org/wiki/The_Beatles" },
      { track_name: "It Don't Come Easy", album_name: "Single", year: 1971, role: "co-writer/producer", source_url: "https://en.wikipedia.org/wiki/It_Don%27t_Come_Easy" },
      { track_name: "Photograph", album_name: "Ringo", year: 1973, role: "co-writer/guitarist", source_url: "https://en.wikipedia.org/wiki/Photograph_(Ringo_Starr_song)" },
      { track_name: "All Those Years Ago", album_name: "Somewhere in England", year: 1981, role: "featured (drums)", source_url: "https://en.wikipedia.org/wiki/All_Those_Years_Ago" },
      { track_name: "Vertical Man sessions", album_name: "Vertical Man", year: 1998, role: "guest performer", source_url: "https://en.wikipedia.org/wiki/Vertical_Man" },
    ],
    weight: 4,
  },

  // ─── GEORGE MARTIN ───
  {
    artist_a: "george-martin",
    artist_b: "john-lennon",
    tracks: [
      { track_name: "All Beatles albums (producer)", album_name: "The Beatles discography", year: 1963, role: "producer", source_url: "https://en.wikipedia.org/wiki/George_Martin" },
    ],
    weight: 5,
  },
  {
    artist_a: "george-martin",
    artist_b: "paul-mccartney",
    tracks: [
      { track_name: "All Beatles albums (producer)", album_name: "The Beatles discography", year: 1963, role: "producer", source_url: "https://en.wikipedia.org/wiki/George_Martin" },
      { track_name: "Tug of War", album_name: "Tug of War", year: 1982, role: "producer", source_url: "https://en.wikipedia.org/wiki/Tug_of_War_(album)" },
    ],
    weight: 5,
  },
  {
    artist_a: "george-martin",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "All Beatles albums (producer)", album_name: "The Beatles discography", year: 1963, role: "producer", source_url: "https://en.wikipedia.org/wiki/George_Martin" },
    ],
    weight: 5,
  },
  {
    artist_a: "george-martin",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "All Beatles albums (producer)", album_name: "The Beatles discography", year: 1963, role: "producer", source_url: "https://en.wikipedia.org/wiki/George_Martin" },
      { track_name: "Sentimental Journey", album_name: "Sentimental Journey", year: 1970, role: "arranger", source_url: "https://en.wikipedia.org/wiki/Sentimental_Journey_(Ringo_Starr_album)" },
    ],
    weight: 5,
  },

  // ─── PHIL SPECTOR ───
  {
    artist_a: "phil-spector",
    artist_b: "john-lennon",
    tracks: [
      { track_name: "Instant Karma!", album_name: "Single", year: 1970, role: "producer", source_url: "https://en.wikipedia.org/wiki/Instant_Karma!" },
      { track_name: "Plastic Ono Band", album_name: "John Lennon/Plastic Ono Band", year: 1970, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/John_Lennon/Plastic_Ono_Band" },
      { track_name: "Imagine", album_name: "Imagine", year: 1971, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/Imagine_(John_Lennon_album)" },
      { track_name: "Happy Xmas (War Is Over)", album_name: "Single", year: 1971, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/Happy_Xmas_(War_Is_Over)" },
      { track_name: "Some Time in New York City", album_name: "Some Time in New York City", year: 1972, role: "producer", source_url: "https://en.wikipedia.org/wiki/Some_Time_in_New_York_City" },
    ],
    weight: 4,
  },
  {
    artist_a: "phil-spector",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "All Things Must Pass", album_name: "All Things Must Pass", year: 1970, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/All_Things_Must_Pass" },
      { track_name: "My Sweet Lord", album_name: "All Things Must Pass", year: 1970, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/My_Sweet_Lord" },
      { track_name: "Bangla Desh", album_name: "Single", year: 1971, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/Bangla_Desh_(song)" },
    ],
    weight: 3,
  },

  // ─── ERIC CLAPTON ───
  {
    artist_a: "eric-clapton",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "While My Guitar Gently Weeps", album_name: "The Beatles (White Album)", year: 1968, role: "lead guitar", source_url: "https://en.wikipedia.org/wiki/While_My_Guitar_Gently_Weeps" },
      { track_name: "Badge", album_name: "Goodbye (Cream)", year: 1969, role: "co-writer", source_url: "https://en.wikipedia.org/wiki/Badge_(song)" },
      { track_name: "All Things Must Pass sessions", album_name: "All Things Must Pass", year: 1970, role: "guitarist", source_url: "https://en.wikipedia.org/wiki/All_Things_Must_Pass" },
      { track_name: "Cloud Nine sessions", album_name: "Cloud Nine", year: 1987, role: "guitarist", source_url: "https://en.wikipedia.org/wiki/Cloud_Nine_(George_Harrison_album)" },
      { track_name: "Concert for George", album_name: "Concert for George", year: 2002, role: "musical director", source_url: "https://en.wikipedia.org/wiki/Concert_for_George" },
    ],
    weight: 4,
  },
  {
    artist_a: "eric-clapton",
    artist_b: "john-lennon",
    tracks: [
      { track_name: "Cold Turkey", album_name: "Single", year: 1969, role: "lead guitar", source_url: "https://en.wikipedia.org/wiki/Cold_Turkey" },
      { track_name: "Live Peace in Toronto 1969", album_name: "Live Peace in Toronto 1969", year: 1969, role: "guitarist (Plastic Ono Band)", source_url: "https://en.wikipedia.org/wiki/Live_Peace_in_Toronto_1969" },
    ],
    weight: 2,
  },
  {
    artist_a: "eric-clapton",
    artist_b: "billy-preston",
    tracks: [
      { track_name: "Concert for George", album_name: "Concert for George", year: 2002, role: "co-performer", source_url: "https://en.wikipedia.org/wiki/Concert_for_George" },
    ],
    weight: 1,
  },
  {
    artist_a: "eric-clapton",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "Concert for George", album_name: "Concert for George", year: 2002, role: "co-performer", source_url: "https://en.wikipedia.org/wiki/Concert_for_George" },
    ],
    weight: 1,
  },

  // ─── JEFF LYNNE ───
  {
    artist_a: "jeff-lynne",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "Cloud Nine", album_name: "Cloud Nine", year: 1987, role: "co-producer/co-writer", source_url: "https://en.wikipedia.org/wiki/Cloud_Nine_(George_Harrison_album)" },
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
      { track_name: "Traveling Wilburys Vol. 3", album_name: "Traveling Wilburys Vol. 3", year: 1990, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._3" },
      { track_name: "Free as a Bird", album_name: "Anthology 1", year: 1995, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/Free_as_a_Bird" },
      { track_name: "Now and Then", album_name: "Now and Then", year: 2023, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/Now_and_Then_(Beatles_song)" },
      { track_name: "Brainwashed", album_name: "Brainwashed", year: 2002, role: "co-producer (posthumous)", source_url: "https://en.wikipedia.org/wiki/Brainwashed_(George_Harrison_album)" },
    ],
    weight: 5,
  },
  {
    artist_a: "jeff-lynne",
    artist_b: "paul-mccartney",
    tracks: [
      { track_name: "Flaming Pie", album_name: "Flaming Pie", year: 1997, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/Flaming_Pie" },
      { track_name: "Now and Then", album_name: "Now and Then", year: 2023, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/Now_and_Then_(Beatles_song)" },
    ],
    weight: 2,
  },
  {
    artist_a: "jeff-lynne",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "Time Takes Time", album_name: "Time Takes Time", year: 1992, role: "producer", source_url: "https://en.wikipedia.org/wiki/Time_Takes_Time" },
    ],
    weight: 1,
  },
  {
    artist_a: "jeff-lynne",
    artist_b: "tom-petty",
    tracks: [
      { track_name: "Full Moon Fever", album_name: "Full Moon Fever", year: 1989, role: "producer/co-writer", source_url: "https://en.wikipedia.org/wiki/Full_Moon_Fever" },
      { track_name: "Into the Great Wide Open", album_name: "Into the Great Wide Open", year: 1991, role: "co-producer", source_url: "https://en.wikipedia.org/wiki/Into_the_Great_Wide_Open" },
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
    ],
    weight: 3,
  },
  {
    artist_a: "jeff-lynne",
    artist_b: "bob-dylan",
    tracks: [
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
      { track_name: "Traveling Wilburys Vol. 3", album_name: "Traveling Wilburys Vol. 3", year: 1990, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._3" },
    ],
    weight: 2,
  },
  {
    artist_a: "jeff-lynne",
    artist_b: "roy-orbison",
    tracks: [
      { track_name: "Mystery Girl", album_name: "Mystery Girl", year: 1989, role: "producer/co-writer", source_url: "https://en.wikipedia.org/wiki/Mystery_Girl" },
      { track_name: "You Got It", album_name: "Mystery Girl", year: 1989, role: "co-writer", source_url: "https://en.wikipedia.org/wiki/You_Got_It" },
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
    ],
    weight: 3,
  },

  // ─── TRAVELING WILBURYS (cross-connections) ───
  {
    artist_a: "george-harrison",
    artist_b: "bob-dylan",
    tracks: [
      { track_name: "I'd Have You Anytime", album_name: "All Things Must Pass", year: 1970, role: "co-writer", source_url: "https://en.wikipedia.org/wiki/I%27d_Have_You_Anytime" },
      { track_name: "If Not for You", album_name: "All Things Must Pass", year: 1970, role: "cover", source_url: "https://en.wikipedia.org/wiki/If_Not_for_You" },
      { track_name: "Concert for Bangladesh", album_name: "The Concert for Bangladesh", year: 1971, role: "performer", source_url: "https://en.wikipedia.org/wiki/The_Concert_for_Bangladesh" },
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
    ],
    weight: 3,
  },
  {
    artist_a: "george-harrison",
    artist_b: "tom-petty",
    tracks: [
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
      { track_name: "Traveling Wilburys Vol. 3", album_name: "Traveling Wilburys Vol. 3", year: 1990, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._3" },
      { track_name: "Concert for George", album_name: "Concert for George", year: 2002, role: "performer", source_url: "https://en.wikipedia.org/wiki/Concert_for_George" },
    ],
    weight: 3,
  },
  {
    artist_a: "george-harrison",
    artist_b: "roy-orbison",
    tracks: [
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
    ],
    weight: 1,
  },
  {
    artist_a: "bob-dylan",
    artist_b: "tom-petty",
    tracks: [
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
      { track_name: "Jammin' Me", album_name: "Let Me Up (I've Had Enough)", year: 1987, role: "co-writer", source_url: "https://en.wikipedia.org/wiki/Jammin%27_Me" },
      { track_name: "True Confessions Tour", album_name: "Tour", year: 1986, role: "touring together", source_url: "https://en.wikipedia.org/wiki/True_Confessions_Tour" },
    ],
    weight: 3,
  },
  {
    artist_a: "bob-dylan",
    artist_b: "roy-orbison",
    tracks: [
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
    ],
    weight: 1,
  },
  {
    artist_a: "tom-petty",
    artist_b: "roy-orbison",
    tracks: [
      { track_name: "Traveling Wilburys Vol. 1", album_name: "Traveling Wilburys Vol. 1", year: 1988, role: "bandmate", source_url: "https://en.wikipedia.org/wiki/Traveling_Wilburys_Vol._1" },
    ],
    weight: 1,
  },

  // ─── BILLY PRESTON ───
  {
    artist_a: "billy-preston",
    artist_b: "john-lennon",
    tracks: [
      { track_name: "Get Back", album_name: "Let It Be", year: 1969, role: "keyboardist", source_url: "https://en.wikipedia.org/wiki/Get_Back" },
    ],
    weight: 1,
  },
  {
    artist_a: "billy-preston",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "All Things Must Pass sessions", album_name: "All Things Must Pass", year: 1970, role: "keyboardist", source_url: "https://en.wikipedia.org/wiki/All_Things_Must_Pass" },
      { track_name: "Concert for Bangladesh", album_name: "The Concert for Bangladesh", year: 1971, role: "performer", source_url: "https://en.wikipedia.org/wiki/The_Concert_for_Bangladesh" },
      { track_name: "That's the Way God Planned It", album_name: "That's the Way God Planned It", year: 1969, role: "Apple Records artist", source_url: "https://en.wikipedia.org/wiki/That%27s_the_Way_God_Planned_It_(album)" },
    ],
    weight: 3,
  },
  {
    artist_a: "billy-preston",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "All-Starr Band performances", album_name: "Ringo Starr & His All-Starr Band", year: 1990, role: "band member", source_url: "https://en.wikipedia.org/wiki/Ringo_Starr_%26_His_All-Starr_Band" },
      { track_name: "Concert for George", album_name: "Concert for George", year: 2002, role: "co-performer", source_url: "https://en.wikipedia.org/wiki/Concert_for_George" },
    ],
    weight: 2,
  },

  // ─── KLAUS VOORMANN ───
  {
    artist_a: "klaus-voormann",
    artist_b: "john-lennon",
    tracks: [
      { track_name: "Plastic Ono Band", album_name: "John Lennon/Plastic Ono Band", year: 1970, role: "bassist", source_url: "https://en.wikipedia.org/wiki/John_Lennon/Plastic_Ono_Band" },
      { track_name: "Imagine", album_name: "Imagine", year: 1971, role: "bassist", source_url: "https://en.wikipedia.org/wiki/Imagine_(John_Lennon_album)" },
      { track_name: "Walls and Bridges", album_name: "Walls and Bridges", year: 1974, role: "bassist", source_url: "https://en.wikipedia.org/wiki/Walls_and_Bridges" },
      { track_name: "Rock 'n' Roll", album_name: "Rock 'n' Roll", year: 1975, role: "bassist", source_url: "https://en.wikipedia.org/wiki/Rock_%27n%27_Roll_(John_Lennon_album)" },
    ],
    weight: 3,
  },
  {
    artist_a: "klaus-voormann",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "All Things Must Pass", album_name: "All Things Must Pass", year: 1970, role: "bassist", source_url: "https://en.wikipedia.org/wiki/All_Things_Must_Pass" },
      { track_name: "Living in the Material World", album_name: "Living in the Material World", year: 1973, role: "bassist", source_url: "https://en.wikipedia.org/wiki/Living_in_the_Material_World" },
    ],
    weight: 2,
  },
  {
    artist_a: "klaus-voormann",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "Ringo", album_name: "Ringo", year: 1973, role: "bassist", source_url: "https://en.wikipedia.org/wiki/Ringo_(album)" },
      { track_name: "Goodnight Vienna", album_name: "Goodnight Vienna", year: 1974, role: "bassist", source_url: "https://en.wikipedia.org/wiki/Goodnight_Vienna" },
    ],
    weight: 2,
  },

  // ─── ELTON JOHN ───
  {
    artist_a: "elton-john",
    artist_b: "john-lennon",
    tracks: [
      { track_name: "Whatever Gets You Thru the Night", album_name: "Walls and Bridges", year: 1974, role: "backing vocals/piano", source_url: "https://en.wikipedia.org/wiki/Whatever_Gets_You_thru_the_Night" },
      { track_name: "Lucy in the Sky with Diamonds", album_name: "Single (cover)", year: 1974, role: "featuring Lennon (as 'Dr. Winston O'Boogie')", source_url: "https://en.wikipedia.org/wiki/Lucy_in_the_Sky_with_Diamonds#Elton_John_version" },
      { track_name: "Madison Square Garden concert", album_name: "Live performance", year: 1974, role: "co-performer (Lennon's last major concert)", source_url: "https://en.wikipedia.org/wiki/Elton_John" },
    ],
    weight: 3,
  },

  // ─── RAVI SHANKAR ───
  {
    artist_a: "ravi-shankar",
    artist_b: "george-harrison",
    tracks: [
      { track_name: "Sitar training sessions", album_name: "N/A", year: 1966, role: "teacher/mentor", source_url: "https://en.wikipedia.org/wiki/Ravi_Shankar" },
      { track_name: "Concert for Bangladesh", album_name: "The Concert for Bangladesh", year: 1971, role: "co-organizer/performer", source_url: "https://en.wikipedia.org/wiki/The_Concert_for_Bangladesh" },
      { track_name: "Shankar Family & Friends", album_name: "Shankar Family & Friends", year: 1974, role: "collaborator", source_url: "https://en.wikipedia.org/wiki/Shankar_Family_%26_Friends" },
    ],
    weight: 3,
  },

  // ─── YOKO ONO ───
  {
    artist_a: "yoko-ono",
    artist_b: "john-lennon",
    tracks: [
      { track_name: "Two Virgins", album_name: "Unfinished Music No.1: Two Virgins", year: 1968, role: "co-creator", source_url: "https://en.wikipedia.org/wiki/Unfinished_Music_No._1:_Two_Virgins" },
      { track_name: "Give Peace a Chance", album_name: "Single", year: 1969, role: "co-performer (Plastic Ono Band)", source_url: "https://en.wikipedia.org/wiki/Give_Peace_a_Chance" },
      { track_name: "Double Fantasy", album_name: "Double Fantasy", year: 1980, role: "co-artist", source_url: "https://en.wikipedia.org/wiki/Double_Fantasy" },
      { track_name: "Happy Xmas (War Is Over)", album_name: "Single", year: 1971, role: "co-performer", source_url: "https://en.wikipedia.org/wiki/Happy_Xmas_(War_Is_Over)" },
      { track_name: "Yoko Ono/Plastic Ono Band", album_name: "Yoko Ono/Plastic Ono Band", year: 1970, role: "artist (Lennon produced)", source_url: "https://en.wikipedia.org/wiki/Yoko_Ono/Plastic_Ono_Band" },
    ],
    weight: 5,
  },

  // ─── HARRY NILSSON ───
  {
    artist_a: "harry-nilsson",
    artist_b: "john-lennon",
    tracks: [
      { track_name: "Pussy Cats", album_name: "Pussy Cats", year: 1974, role: "produced by Lennon", source_url: "https://en.wikipedia.org/wiki/Pussy_Cats" },
      { track_name: "Many Rivers to Cross", album_name: "Pussy Cats", year: 1974, role: "produced by Lennon", source_url: "https://en.wikipedia.org/wiki/Pussy_Cats" },
    ],
    weight: 2,
  },
  {
    artist_a: "harry-nilsson",
    artist_b: "ringo-starr",
    tracks: [
      { track_name: "You're Sixteen", album_name: "Ringo", year: 1973, role: "backing vocals", source_url: "https://en.wikipedia.org/wiki/Ringo_(album)" },
      { track_name: "Son of Dracula", album_name: "Son of Dracula (film)", year: 1974, role: "co-star", source_url: "https://en.wikipedia.org/wiki/Son_of_Dracula_(1974_film)" },
      { track_name: "All-Starr Band final appearance", album_name: "Live", year: 1992, role: "guest performer", source_url: "https://en.wikipedia.org/wiki/Harry_Nilsson" },
    ],
    weight: 3,
  },

  // ─── STEVIE WONDER ───
  {
    artist_a: "stevie-wonder",
    artist_b: "paul-mccartney",
    tracks: [
      { track_name: "Ebony and Ivory", album_name: "Tug of War", year: 1982, role: "duet", source_url: "https://en.wikipedia.org/wiki/Ebony_and_Ivory" },
    ],
    weight: 1,
  },

  // ─── MICHAEL JACKSON ───
  {
    artist_a: "michael-jackson",
    artist_b: "paul-mccartney",
    tracks: [
      { track_name: "The Girl Is Mine", album_name: "Thriller", year: 1982, role: "duet", source_url: "https://en.wikipedia.org/wiki/The_Girl_Is_Mine" },
      { track_name: "Say Say Say", album_name: "Pipes of Peace", year: 1983, role: "duet", source_url: "https://en.wikipedia.org/wiki/Say_Say_Say" },
    ],
    weight: 2,
  },
];

// ─── THEME ───────────────────────────────────────────────────────────────────

const CLUSTER_META = {
  beatles:      { label: "The Beatles",         fill: "#E8443A", text: "#fff",    glow: "#E8443A" },
  uk:           { label: "UK Collaborators",     fill: "#00B4D8", text: "#fff",    glow: "#00B4D8" },
  wilburys:     { label: "Traveling Wilburys",   fill: "#FF8C42", text: "#1a1a1a", glow: "#FF8C42" },
  american:     { label: "American Collaborators", fill: "#7B2D8E", text: "#fff",  glow: "#7B2D8E" },
  "lennon-circle": { label: "Lennon Circle",    fill: "#F0C808", text: "#1a1a1a", glow: "#F0C808" },
  international:{ label: "International",        fill: "#1B998B", text: "#fff",    glow: "#1B998B" },
};

// ─── LAYOUT (force-directed) ────────────────────────────────────────────────

function computeConnectionCounts(nodes, edges) {
  const counts = {};
  nodes.forEach((n) => (counts[n.id] = 0));
  edges.forEach((e) => {
    counts[e.artist_a] = (counts[e.artist_a] || 0) + 1;
    counts[e.artist_b] = (counts[e.artist_b] || 0) + 1;
  });
  return counts;
}

function nodeRadius(connectionCount) {
  return 16 + Math.min(24, connectionCount * 2.5);
}

function initialPositions(nodes, edges, width, height) {
  const cx = width / 2;
  const cy = height / 2;
  const clusterCentroids = {
    beatles:       { x: cx,       y: cy - 30 },
    uk:            { x: cx - 260, y: cy + 100 },
    wilburys:      { x: cx + 280, y: cy + 60 },
    american:      { x: cx - 100, y: cy + 260 },
    "lennon-circle": { x: cx - 200, y: cy - 200 },
    international: { x: cx + 160, y: cy - 220 },
  };

  const clusterNodes = {};
  nodes.forEach((n) => {
    if (!clusterNodes[n.cluster]) clusterNodes[n.cluster] = [];
    clusterNodes[n.cluster].push(n.id);
  });

  const positions = {};
  Object.entries(clusterNodes).forEach(([cluster, ids]) => {
    const centroid = clusterCentroids[cluster] || { x: cx, y: cy };
    const spread = cluster === "beatles" ? 100 : 120;
    ids.forEach((id, i) => {
      const angle = (2 * Math.PI * i) / ids.length - Math.PI / 2;
      positions[id] = {
        x: centroid.x + Math.cos(angle) * spread,
        y: centroid.y + Math.sin(angle) * spread,
      };
    });
  });
  return positions;
}

function runForceLayout(nodes, edges, positions, counts, iterations = 200) {
  const pos = {};
  nodes.forEach((n) => {
    pos[n.id] = { x: positions[n.id].x, y: positions[n.id].y };
  });

  const clusterCentroids = {};
  nodes.forEach((n) => {
    if (!clusterCentroids[n.cluster]) clusterCentroids[n.cluster] = { x: 0, y: 0, count: 0 };
    clusterCentroids[n.cluster].x += pos[n.id].x;
    clusterCentroids[n.cluster].y += pos[n.id].y;
    clusterCentroids[n.cluster].count++;
  });
  Object.values(clusterCentroids).forEach((c) => {
    c.x /= c.count;
    c.y /= c.count;
  });

  for (let iter = 0; iter < iterations; iter++) {
    const cooling = 1 - iter / iterations;
    const forces = {};
    nodes.forEach((n) => (forces[n.id] = { x: 0, y: 0 }));

    // Repulsion
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i].id;
        const b = nodes[j].id;
        const dx = pos[a].x - pos[b].x;
        const dy = pos[a].y - pos[b].y;
        const dist = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
        const rA = nodeRadius(counts[a] || 0);
        const rB = nodeRadius(counts[b] || 0);
        const minDist = rA + rB + 30;
        const repulsion = 8000 / (dist * dist);
        const fx = (dx / dist) * repulsion;
        const fy = (dy / dist) * repulsion;
        forces[a].x += fx;
        forces[a].y += fy;
        forces[b].x -= fx;
        forces[b].y -= fy;

        // Extra push if overlapping
        if (dist < minDist) {
          const push = (minDist - dist) * 0.5;
          forces[a].x += (dx / dist) * push;
          forces[a].y += (dy / dist) * push;
          forces[b].x -= (dx / dist) * push;
          forces[b].y -= (dy / dist) * push;
        }
      }
    }

    // Attraction along edges
    edges.forEach((e) => {
      const dx = pos[e.artist_b].x - pos[e.artist_a].x;
      const dy = pos[e.artist_b].y - pos[e.artist_a].y;
      const dist = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
      const idealDist = 180 - e.weight * 10;
      const attraction = (dist - idealDist) * 0.01;
      const fx = (dx / dist) * attraction;
      const fy = (dy / dist) * attraction;
      forces[e.artist_a].x += fx;
      forces[e.artist_a].y += fy;
      forces[e.artist_b].x -= fx;
      forces[e.artist_b].y -= fy;
    });

    // Gravity toward cluster centroid
    nodes.forEach((n) => {
      const c = clusterCentroids[n.cluster];
      if (c) {
        const dx = c.x - pos[n.id].x;
        const dy = c.y - pos[n.id].y;
        forces[n.id].x += dx * 0.005;
        forces[n.id].y += dy * 0.005;
      }
    });

    // Apply forces
    const maxStep = 8 * cooling;
    nodes.forEach((n) => {
      let fx = forces[n.id].x * cooling;
      let fy = forces[n.id].y * cooling;
      const mag = Math.sqrt(fx * fx + fy * fy);
      if (mag > maxStep) {
        fx = (fx / mag) * maxStep;
        fy = (fy / mag) * maxStep;
      }
      pos[n.id].x += fx;
      pos[n.id].y += fy;
    });
  }

  return pos;
}

// ─── DOT RATING ──────────────────────────────────────────────────────────────

function DotRating({ weight, color }) {
  return (
    <span style={{ letterSpacing: 2, fontSize: 14 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} style={{ color: i < weight ? color : "#444", opacity: i < weight ? 1 : 0.4 }}>
          {i < weight ? "\u25CF" : "\u25CB"}
        </span>
      ))}
    </span>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export default function BeatlesCollaborationNetwork() {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [activeCluster, setActiveCluster] = useState(null);
  const [dragging, setDragging] = useState(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const W = 1100;
  const H = 800;

  const connectionCounts = useMemo(() => computeConnectionCounts(NODES, EDGES), []);

  const [positions, setPositions] = useState(() => {
    const init = initialPositions(NODES, EDGES, W, H);
    return runForceLayout(NODES, EDGES, init, connectionCounts, 250);
  });

  // Adjacency for quick lookup
  const adjacency = useMemo(() => {
    const adj = {};
    NODES.forEach((n) => (adj[n.id] = new Set()));
    EDGES.forEach((e) => {
      adj[e.artist_a].add(e.artist_b);
      adj[e.artist_b].add(e.artist_a);
    });
    return adj;
  }, []);

  // Edges for selected/hovered node
  const getEdgesFor = useCallback(
    (id) => EDGES.filter((e) => e.artist_a === id || e.artist_b === id),
    []
  );

  const nodeMap = useMemo(() => {
    const m = {};
    NODES.forEach((n) => (m[n.id] = n));
    return m;
  }, []);

  // Dragging
  const handleMouseDown = useCallback(
    (e, nodeId) => {
      e.stopPropagation();
      setDragging(nodeId);
    },
    []
  );

  const handleBgMouseDown = useCallback(
    (e) => {
      if (dragging) return;
      setIsPanning(true);
      panStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    },
    [dragging, pan]
  );

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (dragging) {
        const svg = svgRef.current;
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * W - pan.x;
        const y = ((e.clientY - rect.top) / rect.height) * H - pan.y;
        setPositions((prev) => ({ ...prev, [dragging]: { x, y } }));
      } else if (isPanning) {
        const dx = e.clientX - panStart.current.x;
        const dy = e.clientY - panStart.current.y;
        setPan({
          x: panStart.current.panX + (dx / (containerRef.current?.clientWidth || W)) * W,
          y: panStart.current.panY + (dy / (containerRef.current?.clientHeight || H)) * H,
        });
      }
    };
    const handleMouseUp = () => {
      setDragging(null);
      setIsPanning(false);
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, isPanning, pan]);

  // Visible nodes (cluster filter)
  const visibleNodes = activeCluster
    ? NODES.filter((n) => n.cluster === activeCluster)
    : NODES;
  const visibleIds = new Set(visibleNodes.map((n) => n.id));
  const visibleEdges = EDGES.filter(
    (e) => visibleIds.has(e.artist_a) && visibleIds.has(e.artist_b)
  );

  const focusId = selected || hovered;

  // Detail panel data
  const selectedNode = selected ? nodeMap[selected] : null;
  const selectedEdges = selected ? getEdgesFor(selected) : [];

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100vh",
        background: "#0a0a1a",
        color: "#e0e0e0",
        fontFamily: "'Instrument Sans', 'Inter', system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Instrument+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* Header */}
      <div
        style={{
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #1a1a2e",
          flexShrink: 0,
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 22,
              fontFamily: "'Space Mono', monospace",
              fontWeight: 700,
              letterSpacing: 1,
              color: "#fff",
            }}
          >
            THE BEATLES
            <span style={{ color: "#555", fontWeight: 400 }}> / </span>
            <span style={{ color: "#888", fontWeight: 400, fontSize: 16 }}>
              Collaboration Network
            </span>
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: 12, color: "#666" }}>
            {NODES.length} artists &middot; {EDGES.length} verified collaborations &middot; Data from Wikipedia
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveCluster(null)}
            style={{
              padding: "5px 12px",
              borderRadius: 20,
              border: activeCluster === null ? "2px solid #fff" : "1px solid #333",
              background: activeCluster === null ? "#1a1a2e" : "transparent",
              color: "#ccc",
              cursor: "pointer",
              fontSize: 11,
              fontFamily: "'Space Mono', monospace",
            }}
          >
            ALL
          </button>
          {Object.entries(CLUSTER_META).map(([key, meta]) => (
            <button
              key={key}
              onClick={() => setActiveCluster(activeCluster === key ? null : key)}
              style={{
                padding: "5px 12px",
                borderRadius: 20,
                border:
                  activeCluster === key
                    ? `2px solid ${meta.fill}`
                    : "1px solid #333",
                background:
                  activeCluster === key ? meta.fill + "22" : "transparent",
                color: meta.fill,
                cursor: "pointer",
                fontSize: 11,
                fontFamily: "'Space Mono', monospace",
              }}
            >
              {meta.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main area */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* SVG Canvas */}
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          style={{
            flex: 1,
            cursor: dragging ? "grabbing" : isPanning ? "grabbing" : "grab",
            userSelect: "none",
          }}
          onMouseDown={handleBgMouseDown}
          onClick={(e) => {
            if (e.target === svgRef.current || e.target.tagName === "rect") {
              setSelected(null);
            }
          }}
        >
          {/* Defs: glow filters + animated dash */}
          <defs>
            {Object.entries(CLUSTER_META).map(([key, meta]) => (
              <filter key={key} id={`glow-${key}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feFlood floodColor={meta.glow} floodOpacity="0.6" result="color" />
                <feComposite in="color" in2="blur" operator="in" result="shadow" />
                <feMerge>
                  <feMergeNode in="shadow" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            ))}
            <filter id="glow-selected" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feFlood floodColor="#fff" floodOpacity="0.5" result="color" />
              <feComposite in="color" in2="blur" operator="in" result="shadow" />
              <feMerge>
                <feMergeNode in="shadow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background */}
          <rect width={W} height={H} fill="#0a0a1a" />

          {/* Grid dots */}
          <g opacity={0.08}>
            {Array.from({ length: Math.ceil(W / 40) }, (_, i) =>
              Array.from({ length: Math.ceil(H / 40) }, (_, j) => (
                <circle
                  key={`${i}-${j}`}
                  cx={i * 40 + pan.x % 40}
                  cy={j * 40 + pan.y % 40}
                  r={1}
                  fill="#fff"
                />
              ))
            )}
          </g>

          <g transform={`translate(${pan.x}, ${pan.y})`}>
            {/* Edges */}
            {visibleEdges.map((e, i) => {
              const pa = positions[e.artist_a];
              const pb = positions[e.artist_b];
              if (!pa || !pb) return null;

              const isHighlighted =
                focusId && (e.artist_a === focusId || e.artist_b === focusId);
              const isDimmed = focusId && !isHighlighted;

              return (
                <line
                  key={i}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke={
                    isHighlighted
                      ? CLUSTER_META[nodeMap[focusId]?.cluster]?.fill || "#fff"
                      : "#2a2a3a"
                  }
                  strokeWidth={isHighlighted ? e.weight * 1.2 + 1 : Math.max(1, e.weight * 0.8)}
                  opacity={isDimmed ? 0.08 : isHighlighted ? 0.9 : 0.25}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Nodes */}
            {visibleNodes.map((node) => {
              const p = positions[node.id];
              if (!p) return null;
              const r = nodeRadius(connectionCounts[node.id] || 0);
              const meta = CLUSTER_META[node.cluster];
              const isSelected = selected === node.id;
              const isHovered = hovered === node.id;
              const isConnected = focusId && adjacency[focusId]?.has(node.id);
              const isFocus = node.id === focusId;
              const isDimmed = focusId && !isFocus && !isConnected;

              return (
                <g
                  key={node.id}
                  transform={`translate(${p.x}, ${p.y})`}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHovered(node.id)}
                  onMouseLeave={() => setHovered(null)}
                  onMouseDown={(e) => handleMouseDown(e, node.id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(selected === node.id ? null : node.id);
                  }}
                  opacity={isDimmed ? 0.15 : 1}
                >
                  {/* Glow ring on hover/select */}
                  {(isSelected || isHovered) && (
                    <circle
                      r={r + 8}
                      fill="none"
                      stroke={meta.fill}
                      strokeWidth={2}
                      strokeDasharray="6 4"
                      opacity={0.7}
                    >
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0"
                        to="360"
                        dur="8s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}

                  {/* Main circle */}
                  <circle
                    r={r}
                    fill={meta.fill}
                    filter={isSelected ? "url(#glow-selected)" : `url(#glow-${node.cluster})`}
                    opacity={isSelected || isHovered ? 1 : 0.85}
                  />

                  {/* Glossy highlight */}
                  <ellipse
                    cx={-r * 0.25}
                    cy={-r * 0.25}
                    rx={r * 0.45}
                    ry={r * 0.35}
                    fill="url(#none)"
                    opacity={0.3}
                    style={{
                      fill: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 100%)",
                    }}
                  />
                  <ellipse
                    cx={-r * 0.25}
                    cy={-r * 0.25}
                    rx={r * 0.4}
                    ry={r * 0.3}
                    fill="white"
                    opacity={0.15}
                  />

                  {/* Label */}
                  <text
                    y={r + 16}
                    textAnchor="middle"
                    fill="#e0e0e0"
                    fontSize={11}
                    fontWeight={isSelected ? 700 : 500}
                    fontFamily="'Instrument Sans', sans-serif"
                    style={{ pointerEvents: "none", textShadow: "0 1px 4px #000" }}
                  >
                    {node.name}
                  </text>

                  {/* Connection count inside node */}
                  <text
                    textAnchor="middle"
                    dy="0.35em"
                    fill={meta.text}
                    fontSize={r > 25 ? 13 : 10}
                    fontWeight={700}
                    fontFamily="'Space Mono', monospace"
                    style={{ pointerEvents: "none" }}
                  >
                    {connectionCounts[node.id]}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Detail Panel */}
        <div
          style={{
            width: selectedNode ? 340 : 0,
            transition: "width 0.3s ease",
            overflow: "hidden",
            borderLeft: selectedNode ? "1px solid #1a1a2e" : "none",
            flexShrink: 0,
          }}
        >
          {selectedNode && (
            <div style={{ width: 340, padding: 20, overflowY: "auto", height: "100%" }}>
              {/* Close button */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: 18,
                      fontFamily: "'Space Mono', monospace",
                      color: CLUSTER_META[selectedNode.cluster]?.fill,
                    }}
                  >
                    {selectedNode.name}
                  </h2>
                  <p style={{ margin: "4px 0 0", fontSize: 12, color: "#888" }}>
                    {selectedNode.origin}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  style={{
                    background: "none",
                    border: "1px solid #333",
                    color: "#888",
                    borderRadius: 4,
                    cursor: "pointer",
                    padding: "2px 8px",
                    fontSize: 14,
                  }}
                >
                  &times;
                </button>
              </div>

              <p style={{ fontSize: 13, color: "#aaa", lineHeight: 1.5, margin: "12px 0" }}>
                {selectedNode.description}
              </p>

              {/* Genres */}
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                {selectedNode.genres.map((g) => (
                  <span
                    key={g}
                    style={{
                      padding: "2px 8px",
                      borderRadius: 10,
                      background: "#1a1a2e",
                      color: "#aaa",
                      fontSize: 11,
                      border: "1px solid #2a2a3a",
                    }}
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Groups */}
              {selectedNode.groups.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <h4
                    style={{
                      margin: "0 0 6px",
                      fontSize: 11,
                      color: "#666",
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      fontFamily: "'Space Mono', monospace",
                    }}
                  >
                    Groups
                  </h4>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {selectedNode.groups.map((g) => (
                      <span
                        key={g}
                        style={{
                          padding: "2px 8px",
                          borderRadius: 10,
                          background: CLUSTER_META[selectedNode.cluster]?.fill + "22",
                          color: CLUSTER_META[selectedNode.cluster]?.fill,
                          fontSize: 11,
                          border: `1px solid ${CLUSTER_META[selectedNode.cluster]?.fill}44`,
                        }}
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Connections */}
              <h4
                style={{
                  margin: "0 0 10px",
                  fontSize: 11,
                  color: "#666",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                Collaborations ({selectedEdges.length})
              </h4>

              {selectedEdges
                .sort((a, b) => b.weight - a.weight)
                .map((edge, i) => {
                  const otherId =
                    edge.artist_a === selected ? edge.artist_b : edge.artist_a;
                  const other = nodeMap[otherId];
                  if (!other) return null;
                  const otherMeta = CLUSTER_META[other.cluster];
                  return (
                    <div
                      key={i}
                      style={{
                        marginBottom: 14,
                        padding: 12,
                        background: "#0f0f1f",
                        borderRadius: 8,
                        border: "1px solid #1a1a2e",
                        cursor: "pointer",
                      }}
                      onClick={() => setSelected(otherId)}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: 6,
                        }}
                      >
                        <span
                          style={{
                            fontWeight: 600,
                            fontSize: 13,
                            color: otherMeta?.fill || "#ccc",
                          }}
                        >
                          {other.name}
                        </span>
                        <DotRating
                          weight={edge.weight}
                          color={otherMeta?.fill || "#ccc"}
                        />
                      </div>
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                        {edge.tracks.map((t, j) => (
                          <span
                            key={j}
                            style={{
                              padding: "2px 7px",
                              borderRadius: 8,
                              background: "#1a1a2e",
                              color: "#999",
                              fontSize: 10,
                              whiteSpace: "nowrap",
                            }}
                            title={`${t.album_name} (${t.year}) — ${t.role}`}
                          >
                            {t.track_name}
                            <span style={{ color: "#555" }}> &rsquo;{String(t.year).slice(2)}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}

              {/* Wikipedia link */}
              <a
                href={selectedNode.wikipedia_url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  marginTop: 16,
                  padding: "8px 12px",
                  borderRadius: 8,
                  background: "#1a1a2e",
                  color: "#888",
                  fontSize: 12,
                  textAlign: "center",
                  textDecoration: "none",
                  border: "1px solid #2a2a3a",
                }}
              >
                View on Wikipedia &rarr;
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          padding: "8px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #1a1a2e",
          fontSize: 11,
          color: "#555",
          flexShrink: 0,
        }}
      >
        <span>Click a node to see collaborations &middot; Drag to reposition &middot; Drag background to pan</span>
        <span style={{ fontFamily: "'Space Mono', monospace" }}>
          node size = connection count &middot; edge thickness = collaboration weight
        </span>
      </div>
    </div>
  );
}
