  let current = 1; 

  function showOffer() {
    document.getElementById("offer1").style.display = "none";
    document.getElementById("offer2").style.display = "none";
    document.getElementById("offer3").style.display = "none";

    document.getElementById(`offer${current}`).style.display = "block";
  }

  function nextOffer() {
    current++;
    if (current > 3) current = 1;
    showOffer();
  }

  function prevOffer() {
    current--;
    if (current < 1) current = 3;
    showOffer();
  }
  showOffer();

  document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let para1 = document.getElementById("para1");
    let para2 = document.getElementById("para2");
    let para3 = document.getElementById("para3");

   
    para1.style.display = "none";
    para2.style.display = "none";
    para3.style.display = "none";

    let valid = true;

   
    if (name.length < 3 || name.length > 15) {
        para1.innerHTML = "Name must be 3-15 characters.";
        para1.style.display = "block";
        valid = false;
    }

   
    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        para2.innerHTML = "Please enter a valid email.";
        para2.style.display = "block";
        valid = false;
    }

    
    if (subject === "") {
        para3.innerHTML = "Subject cannot be empty.";
        para3.style.display = "block";
        valid = false;
    }

    if (valid) {
        alert("Message sent!"); 
        this.submit();
    }
});















