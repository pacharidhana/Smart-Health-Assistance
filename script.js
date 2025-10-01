// -------------------- Dark/Light Theme Toggle --------------------
document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const btn = document.getElementById("toggleTheme");
  btn.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// -------------------- Disease Data --------------------
const diseases = {
  fever: { symptoms: "High temperature, chills, sweating.", firstAid: "Drink fluids, rest, take paracetamol." },
  headache: { symptoms: "Pain in head, pressure, nausea.", firstAid: "Rest, hydrate, mild pain reliever." },
  stomach: { symptoms: "Abdominal pain, nausea, cramps.", firstAid: "Avoid solid food, hydrate, mild antacids." },
  cold: { symptoms: "Runny nose, sneezing, sore throat.", firstAid: "Rest, warm fluids, vitamin C." },
  cough: { symptoms: "Dry or wet cough, throat irritation.", firstAid: "Honey, warm fluids, avoid cold drinks." },
  muscle: { symptoms: "Muscle aches, stiffness.", firstAid: "Rest, gentle stretching, apply heat." },
  typhoid: { symptoms: "High fever, weakness, stomach pain.", firstAid: "Consult doctor immediately, hydrate." },
  diarrhea: { symptoms: "Frequent loose stools, dehydration.", firstAid: "Hydrate, oral rehydration solution, avoid dairy." },
  asthma: { symptoms: "Shortness of breath, wheezing.", firstAid: "Use inhaler, sit upright, seek help if severe." },
  heart: { symptoms: "Chest pain, shortness of breath, dizziness.", firstAid: "Call emergency services immediately." },
  lungs: { symptoms: "Coughing, difficulty breathing.", firstAid: "Seek medical attention, avoid smoke." }
};

// -------------------- Show Disease Info --------------------
function showDiseaseInfo() {
  const select = document.getElementById("diseaseSelect").value;
  const infoDiv = document.getElementById("diseaseInfo");
  if (select && diseases[select]) {
    infoDiv.innerHTML = `<h3>Symptoms:</h3><p>${diseases[select].symptoms}</p>
                         <h3>First Aid & Suggestions:</h3><p>${diseases[select].firstAid}</p>`;
  } else infoDiv.innerHTML = "";
}

// -------------------- Contact Form --------------------
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert(`Thank you, ${document.getElementById("name").value}! Your message has been sent.`);
  document.getElementById("contactForm").reset();
});

// -------------------- BMI Calculator --------------------
document.getElementById("bmiForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let h = parseFloat(document.getElementById("height").value) / 100;
  let w = parseFloat(document.getElementById("weight").value);
  if (h > 0 && w > 0) {
    let bmi = (w / (h * h)).toFixed(1);
    let category = bmi < 18.5 ? "Underweight" : bmi < 24.9 ? "Normal" : bmi < 29.9 ? "Overweight" : "Obese";
    document.getElementById("bmiResult").innerText = `Your BMI: ${bmi} (${category})`;
  }
});

// -------------------- Meal Planner --------------------
function generateMealPlan() {
  let goal = document.getElementById("mealGoal").value;
  let planDiv = document.getElementById("mealPlan");
  let plan = "";

  if (goal === "weightloss") plan = `
    <ul>
      <li>Breakfast: Oatmeal with fruits & green tea</li>
      <li>Lunch: Grilled chicken salad with vegetables</li>
      <li>Snack: Nuts & seeds</li>
      <li>Dinner: Steamed veggies with quinoa</li>
    </ul>`;
  else if (goal === "muscle") plan = `
    <ul>
      <li>Breakfast: Eggs, whole grain toast & smoothie</li>
      <li>Lunch: Chicken, brown rice & veggies</li>
      <li>Snack: Protein shake & nuts</li>
      <li>Dinner: Salmon with sweet potatoes</li>
    </ul>`;
  else plan = `
    <ul>
      <li>Breakfast: Smoothie with oats & fruits</li>
      <li>Lunch: Balanced grains, protein & vegetables</li>
      <li>Snack: Yogurt & fruits</li>
      <li>Dinner: Lentil soup & salad</li>
    </ul>`;

  planDiv.innerHTML = plan;
}

// -------------------- AI Health Assistant --------------------
function askAssistant() {
  const input = document.getElementById("userInput").value.toLowerCase();
  const chatBox = document.getElementById("chatBox");
  if (!input) return;

  // User message
  const userMsg = document.createElement("p");
  userMsg.classList.add("user");
  userMsg.textContent = input;
  chatBox.appendChild(userMsg);

  // Default response
  let response = "Sorry, I can't answer that. Please select a disease from the list or ask simple health questions.";

  // Check for disease keywords
  for (let key in diseases) {
    if (input.includes(key)) {
      response = `${key.charAt(0).toUpperCase() + key.slice(1)}:
Symptoms: ${diseases[key].symptoms}
First Aid: ${diseases[key].firstAid}`;
      break;
    }
  }

  // Check for BMI question
  if (input.includes("bmi")) response = "You can calculate your BMI using the BMI Calculator section above.";

  // Check for meal suggestions
  if (input.includes("meal") || input.includes("diet")) response = "You can generate a personalized daily meal plan using the Meal Planner section.";

  // Assistant message
  const assistantMsg = document.createElement("p");
  assistantMsg.classList.add("assistant");
  assistantMsg.textContent = response;
  chatBox.appendChild(assistantMsg);

  // Clear input and scroll
  document.getElementById("userInput").value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}

// -------------------- Smooth Scroll for Navigation --------------------
document.querySelectorAll('nav ul li a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});
