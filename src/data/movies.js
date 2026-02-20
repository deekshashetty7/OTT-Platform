// Dummy movie data for Serivia OTT dashboard
// Using placeholder images from picsum.photos for variety

export const featuredMovie = {
  id: 'featured-1',
  title: 'How to Train Your Dragon',
  description: 'A young Viking befriends a dragon and must prove himself to his tribe.',
  poster: 'https://image.tmdb.org/t/p/original/ygGmAO60t8GyqUo9xYeYxSZar3v.jpg',
  backdrop: 'https://image.tmdb.org/t/p/original/ygGmAO60t8GyqUo9xYeYxSZar3v.jpg',
  year: 2025,
  rating: 8.2,
  genres: ['Action', 'Movie', '2025', '6+'],
  duration: '1h 38m',
  trailerVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
};

export const categories = [
  'Trending',
  'Adventure',
  'Action',
  'Comedy',
  'Crime',
  'Drama',
  'Fantasy',
  'Horror',
];

// Sample trailer URLs (direct MP4, no redirect) – reused across movies for demo
const TRAILERS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
];

const t = (i) => TRAILERS[i % TRAILERS.length];

export const moviesByCategory = {
  Trending: [
    { id: 'm1', title: 'Dune: Part Two', year: 2024, rating: 8.5, poster: '', genre: 'Sci-Fi', description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.', trailerVideoUrl: t(0) },
    { id: 'm2', title: 'Oppenheimer', year: 2023, rating: 8.3, poster: '', genre: 'Drama', description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', trailerVideoUrl: t(1) },
    { id: 'm3', title: 'The Batman', year: 2022, rating: 7.8, poster: '', genre: 'Action', description: 'When a killer targets Gotham\'s elite, Batman must uncover the corruption linking his own family to the mystery.', trailerVideoUrl: t(2) },
    { id: 'm4', title: 'Top Gun: Maverick', year: 2022, rating: 8.2, poster: '', genre: 'Action', description: 'After thirty years, Maverick is still pushing the envelope as a top naval aviator and must confront his past.', trailerVideoUrl: t(3) },
    { id: 'm5', title: 'Spider-Man: No Way Home', year: 2021, rating: 8.1, poster: '', genre: 'Action', description: 'With Spider-Man\'s identity revealed, Peter asks Doctor Strange to restore his secret — and unleashes multiverse chaos.', trailerVideoUrl: t(4) },
    { id: 'm6', title: 'Interstellar', year: 2014, rating: 8.7, poster: '', genre: 'Sci-Fi', description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', trailerVideoUrl: t(0) },
    { id: 'm7', title: 'Killers of the Flower Moon', year: 2023, rating: 7.8, poster: '', genre: 'Drama', description: 'When oil is discovered in 1920s Oklahoma, the Osage Nation is targeted by a conspiracy of greed and murder.', trailerVideoUrl: t(1) },
    { id: 'm8', title: 'Poor Things', year: 2023, rating: 8.0, poster: '', genre: 'Drama', description: 'The incredible tale of Bella Baxter, a young woman brought back to life by a brilliant scientist.', trailerVideoUrl: t(2) },
  ],
  Adventure: [
    { id: 'a1', title: 'Indiana Jones and the Dial', year: 2023, rating: 6.9, poster: '', genre: 'Adventure', description: 'Indiana Jones races against time to retrieve a legendary dial that can change the course of history.', trailerVideoUrl: t(3) },
    { id: 'a2', title: 'Jumanji: The Next Level', year: 2019, rating: 6.5, poster: '', genre: 'Adventure', description: 'The gang is back but the game has changed. They must brave the unknown and escape the world\'s most dangerous game.', trailerVideoUrl: t(4) },
    { id: 'a3', title: 'The Lost City', year: 2022, rating: 6.4, poster: '', genre: 'Adventure', description: 'A reclusive romance novelist gets swept up in a real-life kidnapping and jungle adventure with her cover model.', trailerVideoUrl: t(0) },
    { id: 'a4', title: 'Uncharted', year: 2022, rating: 6.4, poster: '', genre: 'Adventure', description: 'Street-smart Nathan Drake is recruited by Victor Sullivan to recover a fortune lost by Ferdinand Magellan.', trailerVideoUrl: t(1) },
    { id: 'a5', title: 'Jungle Cruise', year: 2021, rating: 6.5, poster: '', genre: 'Adventure', description: 'Based on Disneyland\'s theme park ride, a small riverboat takes a scientist and her brother through the Amazon.', trailerVideoUrl: t(2) },
    { id: 'a6', title: 'Free Guy', year: 2021, rating: 7.2, poster: '', genre: 'Adventure', description: 'A bank teller discovers he is actually a background player in an open-world video game.', trailerVideoUrl: t(3) },
  ],
  Action: [
    { id: 'ac1', title: 'John Wick: Chapter 4', year: 2023, rating: 7.7, poster: '', genre: 'Action', description: 'John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, Wick must face a new enemy.', trailerVideoUrl: t(4) },
    { id: 'ac2', title: 'Mission: Impossible 7', year: 2023, rating: 7.5, poster: '', genre: 'Action', description: 'Ethan Hunt and his IMF team must track down a terrifying new weapon that threatens all of humanity.', trailerVideoUrl: t(0) },
    { id: 'ac3', title: 'Fast X', year: 2023, rating: 6.8, poster: '', genre: 'Action', description: 'Dom Toretto and his family are targeted by the vengeful son of drug kingpin Hernan Reyes.', trailerVideoUrl: t(1) },
    { id: 'ac4', title: 'The Equalizer 3', year: 2023, rating: 7.2, poster: '', genre: 'Action', description: 'Robert McCall settles in southern Italy but discovers his new friends are under the control of local crime bosses.', trailerVideoUrl: t(2) },
    { id: 'ac5', title: 'Bullet Train', year: 2022, rating: 7.3, poster: '', genre: 'Action', description: 'Five assassins aboard a fast-moving bullet train find out their missions are connected.', trailerVideoUrl: t(3) },
    { id: 'ac6', title: 'The Gray Man', year: 2022, rating: 6.5, poster: '', genre: 'Action', description: 'When the CIA\'s most skilled operative uncovers dark agency secrets, a global manhunt is triggered.', trailerVideoUrl: t(4) },
  ],
  Comedy: [
    { id: 'c1', title: 'The Super Mario Bros. Movie', year: 2023, rating: 7.5, poster: '', genre: 'Comedy', description: 'A plumber named Mario travels through an underground labyrinth with his brother to save a captured princess.', trailerVideoUrl: t(0) },
    { id: 'c2', title: 'Barbie', year: 2023, rating: 7.2, poster: '', genre: 'Comedy', description: 'Barbie suffers a crisis that leads her to question her world and her existence in the real world.', trailerVideoUrl: t(1) },
    { id: 'c3', title: 'No Hard Feelings', year: 2023, rating: 6.5, poster: '', genre: 'Comedy', description: 'On the brink of losing her home, Maddie agrees to date a wealthy couple\'s awkward 19-year-old son.', trailerVideoUrl: t(2) },
    { id: 'c4', title: 'Cocaine Bear', year: 2023, rating: 6.1, poster: '', genre: 'Comedy', description: 'An oddball group of cops, criminals, tourists and teens converge on a Georgia forest where a black bear goes on a coke-fueled rampage.', trailerVideoUrl: t(3) },
    { id: 'c5', title: 'The Holdovers', year: 2023, rating: 7.9, poster: '', genre: 'Comedy', description: 'A cranky history teacher at a prep school is forced to remain on campus over the holidays with a troubled student.', trailerVideoUrl: t(4) },
    { id: 'c6', title: 'Dungeons & Dragons: Honor Among Thieves', year: 2023, rating: 7.3, poster: '', genre: 'Comedy', description: 'A charming thief and a band of unlikely adventurers undertake an epic heist to reclaim a lost relic.', trailerVideoUrl: t(0) },
  ],
  Crime: [
    { id: 'cr1', title: 'The Irishman', year: 2019, rating: 7.6, poster: '', genre: 'Crime', description: 'Hitman Frank Sheeran looks back at the secrets he kept as a loyal member of the Bufalino crime family.', trailerVideoUrl: t(1) },
    { id: 'cr2', title: 'Knives Out', year: 2019, rating: 7.9, poster: '', genre: 'Crime', description: 'A detective investigates the death of a wealthy patriarch after his family gathers for his 85th birthday.', trailerVideoUrl: t(2) },
    { id: 'cr3', title: 'The Gentlemen', year: 2019, rating: 7.8, poster: '', genre: 'Crime', description: 'An American expat tries to sell off his highly profitable marijuana empire in London.', trailerVideoUrl: t(3) },
    { id: 'cr4', title: 'Glass Onion', year: 2022, rating: 7.1, poster: '', genre: 'Crime', description: 'Tech billionaire Miles Bron invites his friends for a getaway on his private Greek island — and Detective Benoit Blanc is along for the ride.', trailerVideoUrl: t(4) },
    { id: 'cr5', title: 'The Killer', year: 2023, rating: 6.8, poster: '', genre: 'Crime', description: 'After a fateful near-miss, an assassin battles his employers and himself on an international manhunt.', trailerVideoUrl: t(0) },
  ],
  Drama: [
    { id: 'd1', title: 'The Whale', year: 2022, rating: 7.7, poster: '', genre: 'Drama', description: 'A reclusive English teacher suffering from severe obesity attempts to reconnect with his estranged teenage daughter.', trailerVideoUrl: t(1) },
    { id: 'd2', title: 'Aftersun', year: 2022, rating: 7.6, poster: '', genre: 'Drama', description: 'Sophie reflects on the shared joy and private melancholy of a holiday she took with her father twenty years earlier.', trailerVideoUrl: t(2) },
    { id: 'd3', title: 'Everything Everywhere All at Once', year: 2022, rating: 8.0, poster: '', genre: 'Drama', description: 'An aging Chinese immigrant is swept up in an insane adventure where she alone can save the multiverse.', trailerVideoUrl: t(3) },
    { id: 'd4', title: 'The Fabelmans', year: 2022, rating: 7.6, poster: '', genre: 'Drama', description: 'Growing up in post-World War II Arizona, young Sammy Fabelman discovers a shattering family secret and a love of cinema.', trailerVideoUrl: t(4) },
    { id: 'd5', title: 'CODA', year: 2021, rating: 8.0, poster: '', genre: 'Drama', description: 'As a CODA (Child of Deaf Adults), Ruby is the only hearing person in her family. When she joins her school\'s choir, she discovers a gift for singing.', trailerVideoUrl: t(0) },
    { id: 'd6', title: 'Nomadland', year: 2020, rating: 7.3, poster: '', genre: 'Drama', description: 'A woman in her sixties embarks on a journey through the American West after losing everything in the Great Recession.', trailerVideoUrl: t(1) },
    { id: 'd7', title: 'The Father', year: 2020, rating: 8.2, poster: '', genre: 'Drama', description: 'A man refuses all assistance from his daughter as he ages. As he tries to make sense of his changing circumstances, he begins to doubt his loved ones.', trailerVideoUrl: t(2) },
    { id: 'd8', title: 'Past Lives', year: 2023, rating: 8.0, poster: '', genre: 'Drama', description: 'Nora and Hae Sung, two childhood friends, are reunited in New York for one fateful week as they confront destiny and love.', trailerVideoUrl: t(3) },
    { id: 'd9', title: '12 Years a Slave', year: 2013, rating: 8.1, poster: '', genre: 'Drama', description: 'A free Black man is abducted and sold into slavery in the pre-Civil War United States.', trailerVideoUrl: t(4) },
    { id: 'd10', title: 'The Banshees of Inisherin', year: 2022, rating: 7.8, poster: '', genre: 'Drama', description: 'Two lifelong friends find themselves at an impasse when one abruptly ends their relationship.', trailerVideoUrl: t(0) },
  ],
  Fantasy: [
    { id: 'f1', title: 'The Lord of the Rings: The Rings of Power', year: 2022, rating: 7.2, poster: '', genre: 'Fantasy', description: 'Epic drama set thousands of years before the events of J.R.R. Tolkien\'s The Hobbit and The Lord of the Rings.', trailerVideoUrl: t(1) },
    { id: 'f2', title: 'House of the Dragon', year: 2022, rating: 8.5, poster: '', genre: 'Fantasy', description: 'The reign of House Targaryen begins: a tale of power, blood and fire, 200 years before the events of Game of Thrones.', trailerVideoUrl: t(2) },
    { id: 'f3', title: 'The Sandman', year: 2022, rating: 7.7, poster: '', genre: 'Fantasy', description: 'Upon escaping after decades of imprisonment, Dream must retrieve his objects of power and restore his realm.', trailerVideoUrl: t(3) },
    { id: 'f4', title: 'Avatar: The Way of Water', year: 2022, rating: 7.6, poster: '', genre: 'Fantasy', description: 'Jake Sully lives with his newfound family on the moon of Pandora. When a familiar threat returns, he must protect his home.', trailerVideoUrl: t(4) },
    { id: 'f5', title: 'Wonka', year: 2023, rating: 7.2, poster: '', genre: 'Fantasy', description: 'With dreams of opening a shop in a city renowned for its chocolate, a young Willy Wonka discovers that the industry is run by a cartel of greedy chocolatiers.', trailerVideoUrl: t(0) },
  ],
  Horror: [
    { id: 'h1', title: 'Talk to Me', year: 2023, rating: 7.2, poster: '', genre: 'Horror', description: 'When a group of friends discover how to conjure spirits using an embalmed hand, they become hooked on the new thrill — until one of them goes too far.', trailerVideoUrl: t(1) },
    { id: 'h2', title: 'Smile', year: 2022, rating: 6.7, poster: '', genre: 'Horror', description: 'After witnessing a bizarre, traumatic incident involving a patient, a doctor becomes increasingly convinced she is being threatened by an uncanny entity.', trailerVideoUrl: t(2) },
    { id: 'h3', title: 'Nope', year: 2022, rating: 7.0, poster: '', genre: 'Horror', description: 'The residents of a lonely gulch in inland California bear witness to an uncanny and chilling discovery.', trailerVideoUrl: t(3) },
    { id: 'h4', title: 'M3GAN', year: 2023, rating: 6.4, poster: '', genre: 'Horror', description: 'A brilliant toy company roboticist builds a lifelike doll that begins to take on a life of its own.', trailerVideoUrl: t(4) },
    { id: 'h5', title: 'The Black Phone', year: 2022, rating: 7.5, poster: '', genre: 'Horror', description: 'A 13-year-old boy is abducted by a sadistic killer and held in a soundproof basement. When a disconnected phone begins to ring, he discovers he can hear the voices of the killer\'s previous victims.', trailerVideoUrl: t(0) },
  ],
};

// Flatten for "all" or default row
export const allMovies = Object.values(moviesByCategory).flat();
