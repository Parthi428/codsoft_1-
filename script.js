let currentStep = 0;
const steps = document.querySelectorAll(".step");
const progressBar = document.getElementById("progressBar");

function nextStep(step){

  // STEP 1 VALIDATION
  if(step === 1){
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let error = document.getElementById("error1");

    if(name === "" || email === ""){
      error.textContent = "Please fill all fields.";
      return;
    }

    if(!validateEmail(email)){
      error.textContent = "Enter a valid email address.";
      return;
    }

    error.textContent = "";
  }

  // STEP 2 VALIDATION
  if(step === 2){
    let location = document.getElementById("location").value;
    let interest = document.getElementById("interest").value;
    let error = document.getElementById("error2");

    if(location === "" || interest === ""){
      error.textContent = "Please select all options.";
      return;
    }

    error.textContent = "";
  }

  steps[currentStep].classList.remove("active");
  currentStep++;
  steps[currentStep].classList.add("active");

  progressBar.style.width = (currentStep / 3) * 100 + "%";
}

function completeSignup(){

  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let error = document.getElementById("error3");

  if(password.length < 6){
    error.textContent = "Password must be at least 6 characters.";
    return;
  }

  if(password !== confirmPassword){
    error.textContent = "Passwords do not match.";
    return;
  }

  error.textContent = "";

  let name = document.getElementById("name").value;

  document.querySelector(".container").innerHTML = `
    <div class="success">
      <h3>🎉 Welcome, ${name}!</h3>
      <p>Your account has been created successfully.</p>
    </div>
  `;
}

function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}