# Pratique Itabira - Gym Website

This is the source code for a multi-page, responsive website for "Pratique Itabira," a fictional fitness center. The project is built with vanilla HTML, CSS, and JavaScript, focusing on a clean user interface and interactive features like a BMI calculator.

## 📝 Overview

The website serves as a promotional platform for the gym. It includes a homepage with key information, an "About Us" page detailing the gym's history and values, and a functional IMC (Body Mass Index) calculator to engage users. The design is modern, responsive, and user-friendly.

## ✨ Features

  * **Fully Responsive Design:** Adapts seamlessly to desktops, tablets, and mobile devices using CSS Flexbox and Grid.
  * **Multi-Page Structure:**
      * **Home (`index.html`):** A landing page with a hero section, list of services, a contact form, and a location map.
      * **About (`sobre.html`):** Details the gym's history, mission, vision, and company values.
      * **IMC Calculator (`imc.html`):** An interactive tool for users to calculate their Body Mass Index.
  * **Interactive IMC Calculator:**
      * Accepts user weight (kg) and height (cm).
      * Calculates and displays the IMC score and classification (e.g., "Overweight").
      * Dynamically highlights the user's result in a reference table.
      * Features an intuitive UI that hides the form and shows a results card.
  * **JavaScript-powered Functionality:**
      * **Mobile Navigation:** A "hamburger" menu for easy navigation on smaller screens.
      * **Smooth Scrolling:** Graceful scrolling for anchor links.
      * **Contact Form:** A functional front-end form that simulates submission and displays a success message.
      * **Notification Modal:** A reusable modal for alerts and confirmations.
  * **Modern Theming:** Uses CSS Custom Properties (variables) for easy customization of colors and styles.

## 🛠️ Technologies Used

  * **HTML5:** For the structure and content of the web pages.
  * **CSS3:** For styling, layout, and responsiveness.
  * **JavaScript (ES6+):** For all interactive elements and DOM manipulation.

## 📂 Project Structure

The project consists of the following core files:

```
/
├── index.html       # The main landing page
├── sobre.html       # The "About Us" page
├── imc.html         # The IMC Calculator page
├── estilos.css      # All CSS styles for the project
└── scripts.js       # All JavaScript functionality
```

## 🚀 How to Run

This is a static website. No complex setup or dependencies are required.

1.  Download or clone the repository/files to your local machine.
2.  Open the `index.html` file in any modern web browser.

## 💻 Code Highlights

### `scripts.js`

The JavaScript is organized into modular functions, all initialized after the DOM is fully loaded to prevent errors.

  * `setupMobileMenu()`: Toggles the visibility of the navigation menu on mobile.
  * `setupSmoothScroll()`: Implements smooth navigation to page sections.
  * `setupContactForm()`: Handles the contact form submission, preventing page reload and showing a confirmation modal.
  * `setupImcCalculator()`: Contains the full logic for the IMC calculator, including input validation, calculation, and dynamic display of results.
  * `getImcClassification(imc)`: A helper function that returns the correct classification based on the calculated IMC value and highlights the corresponding row in the HTML table.
  * `showModal(message)`: A reusable function to display messages to the user in a clean, non-intrusive modal window.

### `estilos.css`

The stylesheet is structured logically and makes use of modern CSS features.

  * **CSS Variables (`:root`):** Key design tokens like colors and border-radius are defined at the root level, making theme adjustments simple and consistent.
  * **Responsive Design (`@media`):** Media queries are used to adjust the layout for tablet and mobile screen sizes, ensuring a good user experience on all devices.
  * **Dynamic Highlighting (`.highlight`):** A simple class, toggled by JavaScript, provides visual feedback to the user on the IMC results table.
