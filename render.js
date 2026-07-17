/* ======================================
   RENDER JOB CATEGORIES
====================================== */

function renderCategories() {

    const container = document.getElementById("categories");

    if(!container) return;

    let html = "";

    categories.forEach(category => {

        html += `
        
        <div class="category-card">

            <img src="${category.image}" alt="${category.title}">

            <div class="category-content">

                <h3>${category.title}</h3>

            </div>

        </div>

        `;

    });

    container.innerHTML = html;

}


/* ======================================
   RENDER EMPLOYERS
====================================== */

function renderEmployers(){

    const container = document.getElementById("employers");

    if(!container) return;

    let html="";

    employers.forEach(logo=>{

        html+=`

        <div class="employer-box">

            <img src="${logo}" alt="Employer">

        </div>

        `;

    });

    container.innerHTML=html;

}


/* ======================================
   RENDER PROPERTIES
====================================== */

function renderProperties(){

    const container=document.getElementById("properties");

    if(!container) return;

    let html="";

    properties.forEach(item=>{

        html+=`

        <div class="property-card">

            <img src="${item.image}" alt="${item.title}">

            <div class="property-content">

                <h2>${item.price}</h2>

                <h3>${item.title}</h3>

                <p>${item.location}</p>

                <small>${item.time}</small>

            </div>

        </div>

        `;

    });

    container.innerHTML=html;

}


/* ======================================
   RENDER CITIES
====================================== */

function renderCities(){

    const container=document.getElementById("cities");

    if(!container) return;

    let html="";

    cities.forEach(city=>{

        html+=`

        <button class="city-btn">

            ${city}

        </button>

        `;

    });

    container.innerHTML=html;

}


/* ======================================
   RENDER ARTICLES
====================================== */

function renderArticles(){

    const container=document.getElementById("articles");

    if(!container) return;

    let html="";

    articles.forEach(article=>{

        html+=`

        <div class="article-card">

            <img src="${article.image}" alt="${article.title}">

            <div class="article-content">

                <small>${article.date}</small>

                <h3>${article.title}</h3>

                <a href="#">Read More</a>

            </div>

        </div>

        `;

    });

    container.innerHTML=html;

}


/* ======================================
   INITIALIZE WEBSITE
====================================== */

renderCategories();

renderEmployers();

renderProperties();

renderCities();

renderArticles();