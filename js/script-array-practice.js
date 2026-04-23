// // COMP 690 - Module 08 Assignment
// // Author: Aby Nguyen
// // Practice with Arrays

// //STEP 1: Create a string array that contains your five favorite movies. Then, use the console to display the second movie in your array.
// console.log('STEP 1:')
// let myMovies = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth'];

// // Use 1 since index starts at zero to display the second movie.
// console.log(myMovies[1]);

// //STEP 2: Declare an array called movies using the function constructor method. Add the length of 5 into the constructor. Then, assign one of your favorite movies to each index in the array until you have 5 total movies in your array. Then, use the console to display the first movie in your array.
// console.log('STEP 2:')
// let movies = new Array(5);

// // Iterate through the previous list of movies and add them to the new movies array using the arrow function.
// myMovies.forEach((movie, index) => {
//     movies[index] = movie;
// });

// // Use 0 since index starts at zero to display the first movie.
// console.log(movies[0]);

// //STEP 3: Copy your code from step 2. Add a new movie into the 3rd position within your array. Then, use the console to display the length of the array. You should now have 6 total movies stored in the array.
// console.log('STEP 3:')
// let newMoviesList = new Array(5);

// // Iterate through the previous list of movies and add them to the new movies array using the arrow function.
// myMovies.forEach((movie, index) => {
//     newMoviesList[index] = movie;
// });

// // Reference index of 2 for the third position since index starts at zero. Use splice to add and not to replace current values.
// newMoviesList.splice(2, 0, 'The Notebook');

// // Display the length of the array.
// console.log(newMoviesList.length);

// //STEP 4: Declare an array called movies using literal notation. Then, assign one of your favorite movies to each index in the array until you have 5 total movies in your array. Now, use the delete operator to remove the first movie in the array. Use the console to display the contents of the array.
// console.log('STEP 4:')
// let myMoviesB = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth'];
// delete myMoviesB[0];
// console.log(myMoviesB);

// //STEP 5: Declare an array called movies using literal notation. Then, assign one of your favorite movies to each index in the array until you have 7 total movies in your array. Now, use a for/in loop to iterate through the array and display each movie within the console window.
// console.log('STEP 5:')
// let myMoviesC = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth', 'The Notebook', 'The Great Gatsby'];

// for(let movie in myMoviesC){
//     console.log(myMoviesC[movie]);
// }

// //STEP 6: Copy the code from step 5. Now, use a for/of loop to iterate through the array and display each movie within the console window.
// console.log('STEP 6:')
// let myMoviesD = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth', 'The Notebook', 'The Great Gatsby'];

// for(let movie of myMoviesD){
//     console.log(movie);
// }

// //STEP 7: Copy the code from step 5. Using the for/of loop to iterate through the array, display each movie within the console window in a sorted view.
// console.log('STEP 7:')
// let myMoviesE = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth', 'The Notebook', 'The Great Gatsby'];

// myMoviesE.sort();

// for(let movie of myMoviesE){
//     console.log(movie);
// }

// //STEP 8: Copy the code from step 5. Under the existing array, create a new array called leastFavMovies. Populate the array with the 3 movies that you regret watching. Display both arrays within the console window so that it’s formatted to look like this (note the spacing, you must include that too)
// console.log('STEP 8:')
// let myMoviesF = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth', 'The Notebook', 'The Great Gatsby'];
// let leastFavMovies = ['Texas Chainsaw Massacre', 'The Room', 'Gigli'];

// console.log('Movies I like:')
// console.log('\n');

// for(let movie in myMoviesF){
//     console.log(myMoviesF[movie]);
// }
// console.log('\n...\n\n');

// console.log('Movies I regret watching:')
// console.log('\n');

// for(let movie of leastFavMovies){
//     console.log(movie);
// }

// console.log('\n...');

// //STEP 9: Copy the code from step 8. Now, use the concat() method to merge the two arrays together into a single array called movies. Use the console window to display the list in reverse sorted
// console.log('STEP 9:')
// let myMoviesG = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth', 'The Notebook', 'The Great Gatsby'];
// let leastFavMoviesG = ['Texas Chainsaw Massacre', 'The Room', 'Gigli'];

// let moviesConcatenated = myMoviesG.concat(leastFavMoviesG);
// console.log(moviesConcatenated.sort().reverse());

// //STEP 10: Copy the code from step 9. Use an array function to return just the last item in the array and display it within the console window.
// console.log('STEP 10:')

// let myMoviesH = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth', 'The Notebook', 'The Great Gatsby'];
// let leastFavMoviesH = ['Texas Chainsaw Massacre', 'The Room', 'Gigli'];

// let moviesConcatenatedH = myMoviesH.concat(leastFavMoviesH).sort().reverse();
// console.log(moviesConcatenatedH.at(-1));

// //STEP 11: Copy the code from step 10. Remove the previous method and this time use a method to return just the first item in the array and display it within the console window.
// console.log('STEP 11:')

// let myMoviesI = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth', 'The Notebook', 'The Great Gatsby'];
// let leastFavMoviesI = ['Texas Chainsaw Massacre', 'The Room', 'Gigli'];

// let moviesConcatenatedI = myMoviesI.concat(leastFavMoviesI).sort().reverse();
// console.log(moviesConcatenatedI[0]);

// //STEP 12: Programmatically retrieve the movies in your array that you do not like and return their indices. Then, using those indices, programmatically add movies that you do like.
// console.log('STEP 12:')

// let myMoviesJ = ['Pride and Prejudice', 'Deadpool', 'Moulin Rouge', 'Atonement', 'Elizabeth', 'The Notebook', 'The Great Gatsby'];
// let leastFavMoviesJ = ['Texas Chainsaw Massacre', 'The Room', 'Gigli'];
// let moviesJ = myMoviesJ.concat(leastFavMoviesJ);

// // Loop through disliked movies, find disliked index and replace with liked movie.
// leastFavMoviesJ.forEach((leastLikedMovie, i) => {
//     // Save the value of disliked movie index to a variable.
//     let index = moviesJ.indexOf(leastLikedMovie);

//     // Replace the disliked movie with a liked movie using string literal.
//     console.log(`Disliked movie found at index ${index} and replaced with ${myMoviesJ[i]}.`);
//     moviesJ[index] = myMoviesJ[i];
// });

// console.log(moviesJ);

// //STEP 13: Create a multi-dimensional array that contains your 5 favorite movies and their ranking from 1-5. The array should look something like this: movies = [["Movie 1", 1], ["Movie 2", 2], ["Movie 3", 3], ["Movie 4", 4], ["Movie 5", 5]]; Now, loop through the array and filter out and display only the movie names. You must use the filter() method and you’ll need to filter out the names by their primitive data type.
// console.log('STEP 13:')
// let rankedMovies = [['Pride and Prejudice', 2], ['Deadpool', 5], ['Moulin Rouge', 3], ['Atonement', 4], ['Elizabeth', 1]];
// // Use the map() method to loop through the array and return only the name of the movie by the data type.
// let rankedMoviesFiltered = rankedMovies
//     .map(movie => movie[0])
//     .filter(item => typeof item === 'string');

// console.log(rankedMoviesFiltered);

// //STEP 14: Create a string array called employees using literal notation and populate the array with several employee names. Then, create an anonymous function called showEmployee. The function should accept a parameter. Call this function, passing in the employees array into the function as a parameter. Make sure to display the result in the console window. Within the function, loop through the passed in array and display the result so that it looks exactly like this in the console window:
// console.log('STEP 14');
// let employeesArray = ['Aby', 'Nathan', 'Elise', 'Ruben'];

// console.log('Employees:\n\n');

// let showEmployee = function(employeeList){
//     employeeList.forEach(emp => {
//         console.log(emp);
//     });
// }

// showEmployee(employeesArray);

// //STEP 15: Write a JavaScript function to filter false, null, 0 and blank values from an array. Test Data: console.log(filterValues([58, '', 'abcd', true, null, false, 0])) Expected Result: [58, "abcd", true]
// console.log('STEP 15');
// let testData = [58, '', 'abcd', true, null, false, 0];

// // Use the Boolean() to filter out false, null, 0 and blank since it will return false.
// function filterValues(arrayValues){
//     let filteredArray = arrayValues.filter(Boolean);
//     console.log(filteredArray);
// }

// filterValues(testData);

// //STEP 16: Write a JavaScript function to get a random item from an array. So if I create a numeric array with 10 numbers and then pass that array into my function, the function should randomly return one of those numbers.
// console.log('STEP 16');
// // Create an array of int
// let myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// // Create function to take in array
// function getRandomNumber(array) {
//     let randomNum = Math.floor(Math.random() * array.length);
//     console.log(array[randomNum]);
// }

// // Call the functio and pass in the int array
// getRandomNumber(myNumbers);

// //STEP 17: Write a JavaScript function to get the largest number from a numeric array.
// console.log('STEP 17');
// // Create an array of int
// let myNumbersArray = [11, 232, 3, 4, 51, 6, 7, 8, 94, 10];

// // Create a function to hold a value for the largest number in the array
// function getLargestNumber(numArray) {
//     // Create the variable to assign the largest int after iterating through the array.
//     let largestNum = numArray[0];
//     for (let i = 1; i < numArray.length; i++) {
//         if (numArray[i] > largestNum) {
//             largestNum = numArray[i];
//         }
//     }
//     console.log(largestNum);
// }

// // Call the function and pass in the int array
// getLargestNumber(myNumbersArray);
