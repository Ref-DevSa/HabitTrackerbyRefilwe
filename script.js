let habits = [];

// ELEMENTS
const habitForm = document.getElementById("habitForm");
const habitList = document.getElementById("habitList");
const errorMessage = document.getElementById("errorMessage");

const totalHabits = document.getElementById("totalHabits");
const doneHabits = document.getElementById("doneHabits");
const completionRate = document.getElementById("completionRate");

// FORM SUBMIT
habitForm.addEventListener("submit", function(event) {
    event.preventDefault();

    addHabit();
});

// VALIDATE FORM
function validateForm(name, target, category) {

    if (name.trim().length < 3) {
        return "Habit name must be at least 3 characters.";
    }
``
    if (
        isNaN(target) ||
        target < 1 ||
        target > 7 ||
        !Number.isInteger(Number(target))
    ) {
        return "Target must be a whole number between 1 and 7.";
    }

    if (category === "") {
        return "Please select a category.";
    }

    return "";
}

// ADD HABIT
function addHabit() {

    const name = document.getElementById("habitName").value;
    const target = Number(document.getElementById("habitTarget").value);
    const category = document.getElementById("habitCategory").value;

    const validationError = validateForm(name, target, category);

    if (validationError !== "") {
        errorMessage.textContent = validationError;
        return;
    }

    errorMessage.textContent = "";

    const newHabit = {
        id: Date.now(),
        name: name,
        category: category,
        target: target,
        streak: 0,
        doneToday: false
    };

    habits.push(newHabit);

    renderHabits();
    updateSummary();

    habitForm.reset();
}

// RENDER HABITS
function renderHabits() {

    habitList.innerHTML = "";

    habits.forEach(function(habit) {

        const habitCard = document.createElement("div");
        habitCard.classList.add("habit-card");

        const habitInfo = document.createElement("div");
        habitInfo.classList.add("habit-info");

        if (habit.doneToday) {
            habitInfo.classList.add("done");
        }

        habitInfo.innerHTML = `
            <h3>${habit.name}</h3>
            <p>Category: ${habit.category}</p>
            <p>Target: ${habit.target} days/week</p>
            <p>Streak: ${habit.streak}</p>
        `;

        // CHECKBOX
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = habit.doneToday;

        checkbox.addEventListener("change", function() {

            habit.doneToday = checkbox.checked;

            if (habit.doneToday) {
                habit.streak++;
            } else {
                habit.streak--;
            }

            renderHabits();
            updateSummary();
        });

        // DELETE BUTTON
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", function() {
            deleteHabit(habit.id);
        });

        habitCard.appendChild(habitInfo);
        habitCard.appendChild(checkbox);
        habitCard.appendChild(deleteButton);

        habitList.appendChild(habitCard);
    });
}

// DELETE HABIT
function deleteHabit(id) {

    habits = habits.filter(function(habit) {
        return habit.id !== id;
    });

    renderHabits();
    updateSummary();
}

// UPDATE SUMMARY
function updateSummary() {

    const total = habits.length;

    const completed = habits.filter(function(habit) {
        return habit.doneToday;
    }).length;

    let percentage = 0;

    if (total > 0) {
        percentage = Math.round((completed / total) * 100);
    }

    totalHabits.textContent = total;
    doneHabits.textContent = completed;
    completionRate.textContent = percentage + "%";
}