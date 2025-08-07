const company_name = document.getElementById("cname");
const first_name = document.getElementById("fname");
const middle_name = document.getElementById("mname");
const last_name = document.getElementById("lname");
const mail = document.getElementById("mail");
const address = document.getElementById("address");
const phone = document.getElementById("phone");
const theme = document.querySelector(".theme");
const input = document.querySelectorAll("input");
const title = document.querySelector("#title");

function setStyle(element, message, isValid) {
  element.innerHTML = message;
  element.style.color = isValid ? "green" : "red";
}

function storeData() {
  const data = {
    Company_Name: company_name.value.trim(),
    Title: title.value,
    First_Name: first_name.value.trim(),
    Middle_Name: middle_name.value.trim(),
    Last_Name: last_name.value.trim(),
    Email: mail.value.trim(),
    Address: address.value.trim(),
    Phone: phone.value.trim(),
  };
  localStorage.setItem("contactFormData", JSON.stringify(data));
}

function resetform(){
    input.forEach((inp) => {
    inp.value = ""
  });
}

function handleSubmit(e) {
  e.preventDefault();
  if (validateForm()) {
    alert("Successfully Submitted");
    storeData();
    handleReset();
    resetform();
    return true;
  } else {
    showError();
    return false;
  }
}

function validateForm() {
  const regex_cname = /^[A-Za-z0-9\s]{2,50}$/;
  const regex_fname = /^[A-Za-z]{3,15}$/;
  const regex_mname = /^[A-Za-z]{3,10}$/;
  const regex_lname = /^[A-Za-z]{2,10}$/;
  const regex_email = /^[A-Za-z][a-zA-Z0-9!#$%&*().,><?/=-_+]*@gmail\.com$/;
  const regex_address = /^[A-Za-z0-9,/.()-\s]{10,100}$/;
  const regex_phone = /^[0-9]{10}$/;

  const cname = company_name.value.trim();
  const fname = first_name.value.trim();
  const mname = middle_name.value.trim();
  const lname = last_name.value.trim();
  const email = mail.value.trim();
  const add = address.value.trim();
  const no = phone.value.trim();

  const validate_cname = regex_cname.test(cname);
  const validate_fname = regex_fname.test(fname);
  const validate_mname = regex_mname.test(mname);
  const validate_lname = regex_lname.test(lname);
  const validate_email = regex_email.test(email);
  const validate_address = regex_address.test(add);
  const validate_phone = regex_phone.test(no);

  if (
    validate_cname &&
    validate_fname &&
    (validate_mname || mname === "") &&
    validate_lname &&
    validate_email &&
    (validate_address || add === "") &&
    validate_phone
  ) {
    return true;
  }
  return false;
}

function showError() {
  const error_cname = document.querySelector(".error-cname");
  const error_fname = document.querySelector(".error-fname");
  const error_lname = document.querySelector(".error-lname");
  const error_mail = document.querySelector(".error-mail");
  const error_phone = document.querySelector(".error-phone");

  if (company_name.value.trim() === "") {
    setStyle(error_cname, "*Fill this field", false);
    company_name.style.borderBottom = `2px solid red`;
  }
  if (first_name.value.trim() === "") {
    setStyle(error_fname, "*Fill this field", false);
    first_name.style.borderBottom = `2px solid red`;
  }
  if (last_name.value.trim() === "") {
    setStyle(error_lname, "*Fill this field", false);
    last_name.style.borderBottom = `2px solid red`;
  }
  if (mail.value.trim() === "") {
    setStyle(error_mail, "*Fill this field", false);
    mail.style.borderBottom = `2px solid red`;
  }
  if (phone.value.trim() === "") {
    setStyle(error_phone, "*Fill this field", false);
    phone.style.borderBottom = `2px solid red`;
  }
}

function handleReset() {
  const error_cname = document.querySelector(".error-cname");
  const error_fname = document.querySelector(".error-fname");
  const error_mname = document.querySelector(".error-mname");
  const error_lname = document.querySelector(".error-lname");
  const error_mail = document.querySelector(".error-mail");
  const error_address = document.querySelector(".error-address");
  const error_phone = document.querySelector(".error-phone");

  error_cname.innerHTML = "";
  error_fname.innerHTML = "";
  error_mname.innerHTML = "";
  error_lname.innerHTML = "";
  error_mail.innerHTML = "";
  error_address.innerHTML = "";
  error_phone.innerHTML = "";

  company_name.style.borderBottom = isDarkMode
    ? "2px solid aquamarine"
    : "2px solid black";
  first_name.style.borderBottom = isDarkMode
    ? "2px solid aquamarine"
    : "2px solid black";
  middle_name.style.borderBottom = isDarkMode
    ? "2px solid aquamarine"
    : "2px solid black";
  last_name.style.borderBottom = isDarkMode
    ? "2px solid aquamarine"
    : "2px solid black";
  mail.style.borderBottom = isDarkMode
    ? "2px solid aquamarine"
    : "2px solid black";
  address.style.borderBottom = isDarkMode
    ? "2px solid aquamarine"
    : "2px solid black";
  phone.style.borderBottom = isDarkMode
    ? "2px solid aquamarine"
    : "2px solid black";
}

company_name.addEventListener("input", () => {
  const error = document.querySelector(".error-cname");
  const value = company_name.value.trim();
  const regex = /^[A-Za-z0-9\s]{2,50}$/;
  if (value === "") {
    setStyle(error, "", true);
    company_name.style.borderBottom = isDarkMode ? "2px solid aquamarine" : "2px solid black";
  } else if (!regex.test(value)) {
    setStyle(error, "Should not contain any symbol", false);
    company_name.style.borderBottom = `2px solid red`;
  } else {
    setStyle(error, "Looks Good", true);
    company_name.style.borderBottom = `2px solid green`;
  }
});

first_name.addEventListener("input", () => {
  const error = document.querySelector(".error-fname");
  const value = first_name.value.trim();
  const regex = /^[A-Za-z]{3,15}$/;
  if (value === "") {
    setStyle(error, "", true);
    first_name.style.borderBottom = isDarkMode ? "2px solid aquamarine" : "2px solid black";
  } else if (!regex.test(value)) {
    setStyle(error, "Should not contain symbol or number", false);
    first_name.style.borderBottom = `2px solid red`;
  } else {
    setStyle(error, "Looks Good", true);
    first_name.style.borderBottom = `2px solid green`;
  }
});

middle_name.addEventListener("input", () => {
  const error = document.querySelector(".error-mname");
  const value = middle_name.value.trim();
  const regex = /^[A-Za-z]{3,10}$/;
  if (value === "") {
    setStyle(error, "", true);
    middle_name.style.borderBottom = isDarkMode ? "2px solid aquamarine" : "2px solid black";
  } else if (!regex.test(value)) {
    setStyle(error, "Should not contain symbol or number", false);
    middle_name.style.borderBottom = `2px solid red`;
  } else {
    setStyle(error, "Looks Good", true);
    middle_name.style.borderBottom = `2px solid green`;
  }
});

last_name.addEventListener("input", () => {
  const error = document.querySelector(".error-lname");
  const value = last_name.value.trim();
  const regex = /^[A-Za-z]{2,10}$/;
  if (value === "") {
    setStyle(error, "", true);
    last_name.style.borderBottom = isDarkMode ? "2px solid aquamarine" : "2px solid black";
  } else if (!regex.test(value)) {
    setStyle(error, "Should not contain symbol or number", false);
    last_name.style.borderBottom = `2px solid red`;
  } else {
    setStyle(error, "Looks Good", true);
    last_name.style.borderBottom = `2px solid green`;
  }
});

mail.addEventListener("input", () => {
  const error = document.querySelector(".error-mail");
  const value = mail.value.trim();
  const regex = /^[A-Za-z][a-zA-Z0-9!#$%&*().,><?/=-_+]*@gmail\.com$/;
  if (value === "") {
    setStyle(error, "", true);
    mail.style.borderBottom = isDarkMode ? "2px solid aquamarine" : "2px solid black";
  } else if (!regex.test(value)) {
    setStyle(error, "Should not contain any symbol", false);
    mail.style.borderBottom = `2px solid red`;
  } else {
    setStyle(error, "Looks Good", true);
    mail.style.borderBottom = `2px solid green`;
  }
});

address.addEventListener("input", () => {
  const error = document.querySelector(".error-address");
  const value = address.value.trim();
  const regex = /^[A-Za-z0-9,/.()-\s]{10,100}$/;
  if (value === "") {
    setStyle(error, "", true);
    address.style.borderBottom = isDarkMode ? "2px solid aquamarine" : "2px solid black";
  } else if (!regex.test(value)) {
    setStyle(error, "Minimum 10 letter", false);
    address.style.borderBottom = `2px solid red`;
  } else {
    setStyle(error, "Looks Good", true);
    address.style.borderBottom = `2px solid green`;
  }
});

phone.addEventListener("input", () => {
  const error = document.querySelector(".error-phone");
  const value = phone.value.trim();
  const regex = /^[0-9]{10}$/;
  if (value === "") {
    setStyle(error, "", true);
    phone.style.borderBottom = isDarkMode ? "2px solid aquamarine" : "2px solid black";
  } else if (!regex.test(value)) {
    setStyle(error, "Should contain 10 digits", false);
    phone.style.borderBottom = `2px solid red`;
  } else {
    setStyle(error, "Looks Good", true);
    phone.style.borderBottom = `2px solid green`;
  }
});

let isDarkMode = true;
const content = document.querySelector(".content");
const submit = document.querySelector("#submit");
const reset = document.querySelector("#reset");

theme.addEventListener("click", () => {
  isDarkMode = !isDarkMode;

  document.body.style.background = isDarkMode ? "#000" : "#fff";
  content.style.color = isDarkMode ? "aquamarine" : "black";
  title.style.background = isDarkMode ? "black" : "white";
  title.style.color = isDarkMode ? "aliceblue" : "black";
  title.style.borderBottom = isDarkMode
    ? "2px solid aquamarine"
    : "2px solid black";
  submit.style.color = isDarkMode ? "rgb(131, 167, 245)" : "white";
  submit.style.background = isDarkMode ? "black" : "rgba(3, 108, 194, 1)";
  submit.style.border = isDarkMode ? "2px solid aquamarine" : "1px solid black";
  reset.style.color = isDarkMode ? "rgb(246, 135, 135)" : "white";
  reset.style.background = isDarkMode ? "black" : "rgba(243, 48, 38, 1)";
  reset.style.border = isDarkMode ? "2px solid aquamarine" : "1px solid black";

  input.forEach((inp) => {
    inp.style.background = isDarkMode ? "#000" : "#fff";
    inp.style.color = isDarkMode ? "aliceblue" : "#000";
    inp.style.borderBottom = isDarkMode
      ? "2px solid aquamarine"
      : "2px solid black";
  });

  theme.src = isDarkMode ? "light.png" : "dark.png";
});
