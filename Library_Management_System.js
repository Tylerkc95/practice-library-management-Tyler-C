class LibraryItem {
    constructor(title,id,isAvailable) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }
    checkOut() {
        if (this.isAvailable === false) {
            //throw error 
            return `${this.title} is unavailble and cannot be checked out at this time.`
        } else {
            this.isAvailable = false;
            return `You have succesfully checked out ${this.title}!`
        }
    }
    returnItem() {
        if (this.isAvailable === true) {
            //throw error 
            return `${this.title} is not currently checked out. Please try again.`
        } else {
            this.isAvailable = true;
            return `You have succesfully returned ${this.title}!`
        }
    }
}

class Book extends LibraryItem {
    constructor(title,id,isAvailable,author,genre) {
        super(title,id,isAvailable);
        this.author = author;
        this.genre = genre;
    }
}

class DVD extends LibraryItem {
    constructor(title,id,isAvailable,director,duration) {
        super(title,id,isAvailable);
        this.director = director;
        this.duration = duration;
    }
}

class Magazine extends LibraryItem {
    constructor(title,id,isAvailable,issueNumber,publisher) {
        super(title,id,isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

let theHungerGames = new Book("The Hunger Games", 60235, true, "Suzanne Collins", "Dystopian");
let interstellar = new DVD("Interstellar",91277,false,"Christopher Nolan",169);
let time = new Magazine("Time",58241,true,"Vol. 57, no. 1","Time USA, LLC");

const library = [theHungerGames,interstellar,time];

function logItemDetails(item) {
for (let key in item) {
    console.log(`${key}: ${item[key]}`);
}
} 

function logLibraryDetails() {
    console.log();
    library.forEach(item => {
        logItemDetails(item);
        console.log();
    });
}
// Logging details of the items in the library:
console.log("***Initial library details***");

logLibraryDetails();

//Testing checkOut() and returnItem():
console.log("***Testing error handling of checkOut() and returnItem()***\n");

console.log(theHungerGames.returnItem());
console.log(interstellar.checkOut());
console.log(time.returnItem());

//Using checkOut() and returnItem() correctly to change the availability of each item and logging the library details:
console.log("\n***Using checkOut() and returnItem() to change the availability of each item and logging the library details***\n");

console.log(theHungerGames.checkOut());
console.log(interstellar.returnItem());
console.log(time.checkOut());

logLibraryDetails();

//Using checkOut() and returnItem() correctly again for each item and logging the library details:
console.log("***Using checkOut() and returnItem() correctly for each item and logging the library details***\n");

console.log(theHungerGames.returnItem());
console.log(interstellar.checkOut());
console.log(time.returnItem());

logLibraryDetails();