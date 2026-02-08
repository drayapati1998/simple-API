Simple API
Project Description:
This is a simple REST API built using Node.js, Express, and Firebase Realtime Database.
It allows performing CRUD operations (Create, Read, Update, Delete) for the Users,Income,Expenses
Tools Used for the Project:
Node.js,Express.js,Firebase Realtime Database,Thunder Client (for testing APIs), and VS Code
Steps to follow
1.Open the project folder in VS Code.
2.Open Terminal in VS Code.
3.Run this command to install packages:npm install
4.Start the server using:node index.js
5.Check terminal message:It should say: server is running on port 3000
6.Open Thunder Client in VS Code.
7.Use this base URL for testing:http://localhost:3000
To test each route for Users:
1.To get,post all users, send:
GET http://localhost:3000/users
POST  http://localhost:3000/users
2.To PUT and Delete the users send:
PUT http://localhost:3000/users/id
DELETE PUT http://localhost:3000/users/id
To test each route for Income:
1.To get,post all Income, send:
GET http://localhost:3000/income
POST  http://localhost:3000/income
2.To PUT and Delete the income send:
PUT http://localhost:3000/income/id
DELETE PUT http://localhost:3000/income/id
To test each route for Expenses:
1.To get,post all Expenses, send:
GET http://localhost:3000/expenses
POST  http://localhost:3000/expenses
2.To PUT and Delete the expenses send:
PUT http://localhost:3000/expenses/id
DELETE PUT http://localhost:3000/expenses/id

