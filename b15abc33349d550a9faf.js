const loadHomePage = function() {
        
    // Declare the main content container div. This already does exist in the HTML.
    const contentContainer = document.querySelector("#content");
    contentContainer.replaceChildren();

    // Create a new div for the hero section and give it an appropriate class
    const heroContainer = document.createElement("div");
    heroContainer.classList.add("hero-container");

    // Create the next section - short about section. 
    const aboutContainer = document.createElement("div");
    aboutContainer.classList.add("about-container");

    // Then create some more sections...
    const specialsContainer = document.createElement("div");
    specialsContainer.classList.add("specials-container");

    const contactFormContainer = document.createElement("div");
    contactFormContainer.classList.add("contact-form-container");

    const openingTimeContainer =  document.createElement("div");
    openingTimeContainer.classList.add("opening-times-container");


    // <-------------------------------------------------------------------------------------------------->
    // Lets add content to those newly created divs
    // ------------Hero container------------
    // For the main Hero container, create a header 1 element 
    const heroHeader = document.createElement("h1");
    heroHeader.textContent = "Namaste! \n Khau ani Jau!" // Add text to the H1 element
    heroHeader.style.whiteSpace = "pre-line";           // This is to break the textcontent to new line

    heroContainer.appendChild(heroHeader);


    // ------------About Container------------
    // We divide the About container into two - one with the about text and we add an image next to it
    const aboutText = document.createElement("div"); // for the about text, we create a div
    aboutText.classList.add("about-text")

    const aboutImageContainer = document.createElement("div");
    aboutImageContainer.classList.add("about-image-container")

    const aboutTextHeader = document.createElement("h1");
    aboutTextHeader.textContent = "About";

    const aboutTextPara = document.createElement("p");
    aboutTextPara.textContent = "Founded in 2000, Khau ani Jau is known for its unmatched Nepalese taste and impeccable service."

    aboutText.appendChild(aboutTextHeader);
    aboutText.appendChild(aboutTextPara);


    aboutContainer.appendChild(aboutText);
    aboutContainer.appendChild(aboutImageContainer);


    // ------------Specials Container------------
    // Add the specials section - 4 divs, each with an image and text

    // First Special
    const firstSpecial = document.createElement("div")
    firstSpecial.classList.add("first-special");

    const firstSpecialImgContainer = document.createElement("div");
    firstSpecialImgContainer.classList.add("first-specials-image-container");

    const firstSpecialText = document.createElement("p");
    firstSpecialText.textContent = "Khana Set";

    firstSpecial.appendChild(firstSpecialImgContainer);
    firstSpecial.appendChild(firstSpecialText);

    // Second Special
    const secondSpecial = document.createElement("div")
    secondSpecial.classList.add("second-special");

    const secondSpecialImgContainer = document.createElement("div");
    secondSpecialImgContainer.classList.add("second-specials-image-container");

    const secondSpecialText = document.createElement("p");
    secondSpecialText.textContent = "Darlagdo Wings";

    secondSpecial.appendChild(secondSpecialImgContainer);
    secondSpecial.appendChild(secondSpecialText);

    // Third Special
    const thirdSpecial = document.createElement("div")
    thirdSpecial.classList.add("third-special");

    const thirdSpecialImgContainer = document.createElement("div");
    thirdSpecialImgContainer.classList.add("third-specials-image-container");

    const thirdSpecialText = document.createElement("p");
    thirdSpecialText.textContent = "Hatke Momo";

    thirdSpecial.appendChild(thirdSpecialImgContainer);
    thirdSpecial.appendChild(thirdSpecialText);

    // Fourth Special
    const fourthSpecial = document.createElement("div")
    fourthSpecial.classList.add("fourth-special");

    const fourthSpecialImgContainer = document.createElement("div");
    fourthSpecialImgContainer.classList.add("fourth-specials-image-container");

    const fourthSpecialText = document.createElement("p");
    fourthSpecialText.textContent = "Chatak Chaat";

    fourthSpecial.appendChild(fourthSpecialImgContainer);
    fourthSpecial.appendChild(fourthSpecialText);

    // Now append all of the "special" children to the specials content container.
    const specialsContentContainer = document.createElement("div")
    specialsContentContainer.classList.add("specials-content-container")

    specialsContentContainer.appendChild(firstSpecial);
    specialsContentContainer.appendChild(secondSpecial);
    specialsContentContainer.appendChild(thirdSpecial);
    specialsContentContainer.appendChild(fourthSpecial);

    // Now add a H1 for Specials
    const specialsHeader = document.createElement("h1");
    specialsHeader.textContent = "Our Specials";


    // Finally append all the specials to the main specials container
    specialsContainer.appendChild(specialsHeader);
    specialsContainer.appendChild(specialsContentContainer);


    // ------------Contact Container------------
    // For Contact, we have two sections - on the left, we have contact texts and on the right
    //   we have a form for submitting enquiries.

    // The left hand section i.e the Texts section
    const contactText = document.createElement("div");
    contactText.classList.add("contact-text");

    const contactTextHeader = document.createElement("h1");
    contactTextHeader.textContent = "Contact";

    const contactTextAdd = document.createElement("p");
    contactTextAdd.textContent = "180 George Street, Sydney, NSW 2000";

    const contactTextEmail = document.createElement("p");
    contactTextEmail.textContent = "info@khauanijau.com";

    const contactTextPhn = document.createElement("p");
    contactTextPhn.textContent = "123-456-789";


    contactText.appendChild(contactTextHeader);
    contactText.appendChild(contactTextAdd);
    contactText.appendChild(contactTextEmail);
    contactText.appendChild(contactTextPhn);


    // The right hand section i.e the Form section
    const contactFormDiv = document.createElement("div");
    contactFormDiv.classList.add("form-container");

    // Create the main form element
    const contactForm = document.createElement("form");

    // Label for Name
    const nameLabel =  document.createElement("label");
    nameLabel.setAttribute('for', 'userName');
    nameLabel.textContent = "Name *";
    // Input for the above label
    const nameInput = document.createElement("input");
    nameInput.setAttribute("type", "text");
    nameInput.setAttribute("id", "userName");
    nameInput.setAttribute("name", "userName");
    nameInput.setAttribute("placeholder", "Enter your name");

    // Label for Email
    const emailLabel =  document.createElement("label");
    emailLabel.setAttribute('for', 'email');
    emailLabel.textContent = "Email *";
    // Input for the above label
    const emailInput = document.createElement("input");
    emailInput.setAttribute("type", "email");
    emailInput.setAttribute("id", "email");
    emailInput.setAttribute("name", "email");
    emailInput.setAttribute("placeholder", "you@example.com");

    // Label for Phone
    const phoneLabel =  document.createElement("label");
    phoneLabel.setAttribute('for', 'phone');
    phoneLabel.textContent = "Phone";
    // Input for the above label
    const phoneInput = document.createElement("input");
    phoneInput.setAttribute("type", "number");
    phoneInput.setAttribute("id", "phone");
    phoneInput.setAttribute("name", "phone");
    phoneInput.setAttribute("placeholder", "0123456");

    // Label for Subject
    const subjectLabel =  document.createElement("label");
    subjectLabel.setAttribute('for', 'subject');
    subjectLabel.textContent = "Subject";
    // Input for the above label
    const subjectInput = document.createElement("input");
    subjectInput.setAttribute("type", "text");
    subjectInput.setAttribute("id", "subject");
    subjectInput.setAttribute("name", "subject");
    subjectInput.setAttribute("placeholder", "Type the subject");

    // Label for Message
    const messageLabel =  document.createElement("label");
    messageLabel.setAttribute('for', 'message');
    messageLabel.textContent = "Message";
    // For message, we use textarea
    const messageArea = document.createElement("textarea");
    messageArea.setAttribute("id", "message");
    messageArea.setAttribute("rows", "5");
    messageArea.setAttribute("columns", "33");
    messageArea.setAttribute("placeholder", "Type your message here....");

    // Submit button
    const submitButton = document.createElement("button");
    submitButton.textContent = "Submit";
    submitButton.setAttribute("type", "submit");

    contactForm.appendChild(nameLabel);
    contactForm.appendChild(nameInput);

    contactForm.appendChild(emailLabel);
    contactForm.appendChild(emailInput);

    contactForm.appendChild(phoneLabel);
    contactForm.appendChild(phoneInput);

    contactForm.appendChild(subjectLabel);
    contactForm.appendChild(subjectInput);

    contactForm.appendChild(messageLabel);
    contactForm.appendChild(messageArea);

    contactForm.appendChild(submitButton);

    contactFormDiv.appendChild(contactForm);


    // Append both the sections to the main Contacts Container
    contactFormContainer.appendChild(contactText);
    contactFormContainer.appendChild(contactFormDiv);

    // ------------Opening Times Container------------
    const openingTimeHeaderText = document.createElement("h2");
    openingTimeHeaderText.textContent = "Opening Hours";

    const openingTimeTextFirst = document.createElement("p")
    openingTimeTextFirst.classList.add("first-text")
    openingTimeTextFirst.textContent = "Dine In or Take Away"

    const openingTimeTextSecond = document.createElement("p")
    openingTimeTextSecond.classList.add("second-text")
    openingTimeTextSecond.textContent = "Monday - Saturady: 11am - 11pm"

    const openingTimeTextThird = document.createElement("p")
    openingTimeTextThird.classList.add("third-text")
    openingTimeTextThird.textContent = "Sunday: 11am - 7pm"

    openingTimeContainer.appendChild(openingTimeHeaderText);
    openingTimeContainer.appendChild(openingTimeTextFirst);
    openingTimeContainer.appendChild(openingTimeTextSecond);
    openingTimeContainer.appendChild(openingTimeTextThird);


    // <-------------------------------------------------------------------------------------------------->

    // Append everything to the content container
    contentContainer.appendChild(heroContainer)
    contentContainer.appendChild(aboutContainer)
    contentContainer.appendChild(specialsContainer)
    contentContainer.appendChild(contactFormContainer)
    contentContainer.appendChild(openingTimeContainer)
    
    // Here we manager the states of all the button colors.
    // Bases on what page is loaded, we dynamically change the colors of the buttons.
    const homeButton = document.querySelector(".home-btn");
    homeButton.style.color = "rgb(243, 171, 83)";

    const aboutButton = document.querySelector(".about-btn");
    aboutButton.style.color = "black";

    const menuButton = document.querySelector(".menu-btn");
    menuButton.style.color = "black";
}


export { loadHomePage };