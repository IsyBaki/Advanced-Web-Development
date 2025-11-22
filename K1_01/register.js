let authorCount = 1;

function addAuthor() {
    authorCount++;
    const container = document.getElementById('authors-container');

    const div = document.createElement('div');
    div.classList.add('author-entry');
    div.innerHTML = `
        <label for="author${authorCount}">Author Name:</label><br>
        <input type="text" id="author${authorCount}" name="author[]" required minlength="5" maxlength="100">
        <div class="error-message" id="error-author${authorCount}"></div><br><br>

        <label for="affiliation${authorCount}">Affiliation:</label><br>
        <input type="text" id="affiliation${authorCount}" name="affiliation[]" required minlength="10" maxlength="100">
        <div class="error-message" id="error-affiliation${authorCount}"></div><br><br>

        <label for="email${authorCount}">Email:</label><br>
        <input type="email" id="email${authorCount}" name="email[]" required>
        <div class="error-message" id="error-email${authorCount}"></div><br><br>
    `;
    container.appendChild(div);
}

function removeAuthor() {
    if (authorCount > 1) {
        const container = document.getElementById('authors-container');
        container.removeChild(container.lastElementChild);
        authorCount--;
    } else {
        alert("At least one author is required.");
    }
}

function validation() {
    const form = document.getElementById('paperForm');
    let hasError = false;

    // --- Title ---
    const title = form.title.value.trim();
    let titleError = document.getElementById('error-title');
    if (!titleError) {
        titleError = document.createElement('div');
        titleError.id = 'error-title';
        title.parentNode.insertBefore(titleError, title.nextSibling);
    }
    if (title.length < 5 || title.length > 100) {
        titleError.textContent = "Title must be 5-100 characters.";
        hasError = true;
    } else titleError.textContent = '';

    // --- Abstract ---
    const abstract = form.abstract.value.trim();
    let abstractError = document.getElementById('error-abstract');
    if (!abstractError) {
        abstractError = document.createElement('div');
        abstractError.id = 'error-abstract';
        form.abstract.parentNode.insertBefore(abstractError, form.abstract.nextSibling);
    }
    if (abstract.length < 50 || abstract.length > 1000) {
        abstractError.textContent = "Abstract must be 50-1000 characters.";
        hasError = true;
    } else abstractError.textContent = '';

    // --- Keywords ---
    const keywords = form.keywords.value.trim();
    let keywordsError = document.getElementById('error-keywords');
    if (!keywordsError) {
        keywordsError = document.createElement('div');
        keywordsError.id = 'error-keywords';
        form.keywords.parentNode.insertBefore(keywordsError, form.keywords.nextSibling);
    }
    if (!keywords || keywords.split(',').length === 0) {
        keywordsError.textContent = "At least one keyword required.";
        hasError = true;
    } else keywordsError.textContent = '';

    // --- Authors and emails ---
    const authors = form.querySelectorAll('input[name="author[]"]');
    const affiliations = form.querySelectorAll('input[name="affiliation[]"]');
    const emails = form.querySelectorAll('input[name="email[]"]');

    for (let i = 0; i < authors.length; i++) {
        const authorError = document.getElementById(`error-${authors[i].id}`);
        if (authors[i].value.trim().length < 5) {
            authorError.textContent = `Author ${i+1} name too short.`;
            hasError = true;
        } else authorError.textContent = '';

        const affError = document.getElementById(`error-${affiliations[i].id}`);
        if (affiliations[i].value.trim().length < 10) {
            affError.textContent = `Author ${i+1} affiliation too short.`;
            hasError = true;
        } else affError.textContent = '';

        const emailError = document.getElementById(`error-${emails[i].id}`);
        if (!validateEmail(emails[i].value.trim())) {
            emailError.textContent = `Author ${i+1} email invalid.`;
            hasError = true;
        } else emailError.textContent = '';
    }

    // --- PDF file ---
    const fileInput = form.file;
    let fileError = document.getElementById('error-file');
    if (!fileError) {
        fileError = document.createElement('div');
        fileError.id = 'error-file';
        fileInput.parentNode.insertBefore(fileError, fileInput.nextSibling);
    }
    if (!fileInput.files.length) {
        fileError.textContent = "PDF file is required.";
        hasError = true;
    } else if (!fileInput.files[0].name.endsWith(".pdf")) {
        fileError.textContent = "File must be PDF.";
        hasError = true;
    } else fileError.textContent = '';

   
    if (hasError) return false;

    
    window.location.href = "confirmation.html";
    return false;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
