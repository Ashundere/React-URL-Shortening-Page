# Url Shortening Landing Page

This page will shorten given urls using Bitly API.

### Description

Using Bitly API, this page will take a given input URL and shorten it to a Bitly url. It will also display both the original and the shortened url underneath the form. There you can copy the shortened url by pressing the copy button next to it. Even when refreshing the page, the previous urls can be accessed via sessionStorage.

## Getting Started

### Link
https://ashundere.github.io/

### Dependencies
None!

### Authors

Devon Jones
Github: [@Ashundere](https://github.com/Ashundere)

## Version History

0.1
-Initial Release


## Acknowledgments

JS MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript

W3Schools: https://www.w3schools.com/

Frontend Mentor: https://www.frontendmentor.io/challenges/url-shortening-api-landing-page-2ce3ob-G

Bitly Developer: https://dev.bitly.com/docs/getting-started/introduction/

## Reflection

I started out by converting my original css and html into components and jsx. Then I created contexts, types, and an approvider component to handle all of my data and functions. Afterwards, I added functionality to the components themselves. This required me to use my context to save the links created by the shortening bar. I used custom hooks to fetch the data and save it to session storage. Then I mapped through the list of saved urls in my session storage to display them directly on the page.
