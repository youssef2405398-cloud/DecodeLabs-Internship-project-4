const API_URL = "http://localhost:5000/api/v1/interns";
const internForm = document.getElementById('internForm');
const internNameInput = document.getElementById('internName');
const internRoleInput = document.getElementById('internRole');
const loadBtn = document.getElementById('loadBtn');
const internList = document.getElementById('internList');
const loader = document.getElementById('loader');
const errorBanner = document.getElementById('errorBanner');

function showLoading(isLoading) {
    if (isLoading) {
        loader.classList.remove('hidden');
        errorBanner.classList.add('hidden');
    } else {
        loader.classList.add('hidden');
    }
}

function displayGlobalError(message) {
    errorBanner.textContent = message; 
    errorBanner.classList.remove('hidden');
}



async function loadInterns() {
    showLoading(true);
    internList.innerHTML = "";

    try {
        
        const response = await fetch(API_URL, {
            method: 'GET'
        });

        if (!response.ok) {
            
            throw new Error(`HTTP Error Status Encountered: ${response.status}`);
        }

        const data = await response.json();

        data.forEach(intern => {
            const li = document.createElement('li');
            
            const textContainer = document.createElement('span');
            textContainer.textContent = intern.name; 

            const tagContainer = document.createElement('span');
            tagContainer.classList.add('intern-tag');
            tagContainer.textContent = intern.role;

            li.appendChild(textContainer);
            li.appendChild(tagContainer);
            internList.appendChild(li);
        });

    } catch (error) {
        console.error("Diagnostic Registry Error Logs:", error);
        displayGlobalError(`Network Link Failure: ${error.message}. Please verify the backend API environment.`);
    } finally {
        
        showLoading(false);
    }
}


async function registerNewIntern(event) {
    event.preventDefault(); 
    
    const payload = {
        name: internNameInput.value.trim(),
        role: internRoleInput.value.trim()
    };

    showLoading(true);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload) 
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({ message: "Unknown Context Event" }));
            throw new Error(`[${response.status}] - ${errData.message}`);
        }

        internForm.reset();
        
        await loadInterns();

    } catch (error) {
        console.error("Form Pipeline Catch:", error);
        displayGlobalError(`Unable to save intern data: ${error.message}`);
        showLoading(false);
    }
}

loadBtn.addEventListener('click', loadInterns);
internForm.addEventListener('submit', registerNewIntern);

document.addEventListener('DOMContentLoaded', loadInterns);