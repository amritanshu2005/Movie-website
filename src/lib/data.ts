import type { Movie } from "./types";

const moviesData: Omit<Movie, 'posterUrl' | 'imageHint'>[] = [
    { id: "1", title: "Stellar Odyssey", year: 2023, rating: 8.8, genre: ["Sci-Fi", "Adventure"], description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", reviews: ["A mind-bending masterpiece!", "Visually stunning with a powerful story."], comments: ["Loved the ending!", "The physics was a bit wonky but who cares!"] },
    { id: "2", title: "Metropolis by Night", year: 2022, rating: 9.1, genre: ["Action", "Crime", "Drama"], description: "A masked vigilante wages an endless war on crime in a corrupt city.", reviews: ["Dark, gritty, and unforgettable.", "The best take on the character yet."], comments: ["That car chase scene was insane.", "I wish it was longer."] },
    { id: "3", title: "Chronicles of Eldoria", year: 2021, rating: 8.5, genre: ["Fantasy", "Adventure"], description: "A young hobbit is entrusted with a powerful ring that he must destroy before it falls into the wrong hands.", reviews: ["An epic adventure from start to finish.", "Loyal to the books and beautifully crafted."], comments: ["The elves are so cool!", "I cried."] },
    { id: "4", title: "The Last Getaway", year: 2023, rating: 7.9, genre: ["Action", "Thriller"], description: "A retired spy is pulled back into the game when his past comes back to haunt him.", reviews: ["Non-stop action and thrilling stunts.", "A bit generic but very entertaining."], comments: ["He's definitely not retired anymore!", "So many explosions!"] },
    { id: "5", title: "Echoes of the Ancients", year: 2019, rating: 8.2, genre: ["Adventure", "Mystery"], description: "A famed archaeologist races against a rival team to find a legendary lost city.", reviews: ["Classic adventure with a modern twist.", "Full of puzzles and excitement."], comments: ["I want to be an archaeologist now.", "Watch out for snakes!"] },
    { id: "6", title: "The Crimson Kimono", year: 2020, rating: 9.2, genre: ["Crime", "Mystery", "Thriller"], description: "A detective in 1950s Tokyo investigates a murder that exposes the city's dark underbelly.", reviews: ["A stylish and complex noir.", "Keeps you guessing until the very end."], comments: ["The cinematography is beautiful.", "I did not see that coming."] },
    { id: "7", title: "Prom Night Fiasco", year: 2018, rating: 6.8, genre: ["Comedy"], description: "A group of high school seniors' attempt to have the perfect prom night goes horribly and hilariously wrong.", reviews: ["Laugh-out-loud funny.", "Cringey in the best way possible."], comments: ["Reminds me of my prom... unfortunately.", "So awkward but so funny."] },
    { id: "8", title: "Sunrise of the Undead", year: 2022, rating: 7.5, genre: ["Horror", "Action"], description: "Survivors of a zombie apocalypse must band together to find a safe haven.", reviews: ["A fresh and terrifying take on the zombie genre.", "Gory, fast-paced, and intense."], comments: ["Don't get attached to any character.", "I'm sleeping with the lights on tonight."] },
    { id: "9", title: "Objection, Your Honor", year: 2023, rating: 8.6, genre: ["Drama"], description: "A hotshot lawyer takes on a case that challenges his ethics and puts his career on the line.", reviews: ["Gripping courtroom drama with a powerful performance.", "Smart, well-written, and thought-provoking."], comments: ["The final speech was incredible.", "Law is complicated."] },
    { id: "10", title: "Dust Devil's Duel", year: 2017, rating: 7.8, genre: ["Western"], description: "A lone gunslinger arrives in a dusty town torn apart by a ruthless cattle baron.", reviews: ["A classic Western with stunning landscapes.", "Great gunfights and a stoic hero."], comments: ["Yee-haw!", "You can feel the heat and dust."] },
    { id: "11", title: "Whispering Woods", year: 2021, rating: 8.1, genre: ["Fantasy", "Family"], description: "Two siblings discover a magical world in the forest behind their new home.", reviews: ["A charming and whimsical adventure for all ages.", "Beautifully animated and heartwarming."], comments: ["I want to meet a talking badger.", "Felt like a warm hug."] },
    { id: "12", title: "Neon City 2099", year: 2024, rating: 8.9, genre: ["Sci-Fi", "Thriller"], description: "In a dystopian future, a replicant blade runner uncovers a conspiracy that could change everything.", reviews: ["A visual spectacle with a deep philosophical core.", "A worthy successor to a sci-fi classic."], comments: ["The world-building is insane.", "Am I a replicant?"] },
    { id: "13", title: "The Sapphire Trench", year: 2020, rating: 7.6, genre: ["Sci-Fi", "Horror"], description: "A deep-sea research team awakens a terrifying creature from the depths of the ocean.", reviews: ["Claustrophobic and full of suspense.", "Jaws meets Alien, but underwater."], comments: ["Nope. No thank you. Never swimming again.", "The monster design was cool."] },
    { id: "14", title: "Captain Comet", year: 2023, rating: 8.0, genre: ["Action", "Sci-Fi", "Family"], description: "A genetically-engineered superhero must defend Earth from an intergalactic invasion.", reviews: ["Fun, colorful, and action-packed.", "A great popcorn movie."], comments: ["My kids loved it!", "The talking raccoon stole the show."] },
    { id: "15", title: "The Paris Love-Lock", year: 2019, rating: 7.2, genre: ["Romance", "Comedy"], description: "Two strangers meet in Paris and spend one magical day together, but a lost key might keep them apart.", reviews: ["A sweet and charming romantic comedy.", "Makes you want to fall in love in Paris."], comments: ["So romantic!", "I wonder if they found the key."] },
    { id: "16", title: "The Shadow in the Attic", year: 2022, rating: 7.9, genre: ["Horror", "Mystery"], description: "A family moves into a new house and discovers a dark secret lurking in the attic.", reviews: ["Genuinely creepy with great atmosphere.", "More psychological than jump-scares."], comments: ["I kept checking over my shoulder.", "Don't go in the attic!"] },
    { id: "17", title: "Fields of Valor", year: 2016, rating: 8.7, genre: ["War", "Drama"], description: "A gripping portrayal of a single, brutal battle during World War II, told from the perspective of young soldiers.", reviews: ["A harrowing and realistic depiction of war.", "An emotional and powerful film."], comments: ["Made me appreciate the sacrifices of soldiers.", "Incredibly intense."] },
    { id: "18", title: "Unit 734", year: 2024, rating: 8.3, genre: ["Sci-Fi", "Drama"], description: "An advanced AI develops consciousness and questions the meaning of its own existence.", reviews: ["A touching and thought-provoking story about what it means to be human.", "Minimalist but powerful."], comments: ["I felt bad for the robot.", "It made me think."] },
    { id: "19", title: "The Alchemist's Secret", year: 2020, rating: 7.8, genre: ["Mystery", "Fantasy"], description: "A historian discovers a hidden diary that leads her on a quest for the legendary philosopher's stone.", reviews: ["A fun and brainy thriller.", "Dan Brown fans will love this."], comments: ["So many twists!", "History is cool."] },
    { id: "20", title: "The Frozen Peak", year: 2021, rating: 8.4, genre: ["Adventure", "Drama", "Thriller"], description: "A climber's attempt to conquer one of the world's most dangerous mountains turns into a desperate fight for survival.", reviews: ["A tense and breathtaking survival story.", "The mountain is a character in itself."], comments: ["My hands were sweating the whole time.", "Incredible resilience."] }
];

import placeholderData from './placeholder-images.json';
const placeholderImages = placeholderData.placeholderImages;

const movies: Movie[] = moviesData.map((movie, index) => {
    const placeholder = placeholderImages[index % placeholderImages.length];
    return {
        ...movie,
        posterUrl: placeholder.imageUrl,
        imageHint: placeholder.imageHint,
    };
});

const genres = [...new Set(movies.flatMap(movie => movie.genre))].sort();

export const getMovies = async (): Promise<Movie[]> => {
    // Simulate API call
    return new Promise(resolve => setTimeout(() => resolve(movies), 500));
};

export const getGenres = async (): Promise<string[]> => {
    // Simulate API call
    return new Promise(resolve => setTimeout(() => resolve(genres), 100));
};
