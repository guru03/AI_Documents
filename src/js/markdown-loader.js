document.addEventListener('DOMContentLoaded', function () {

    const contentContainer = document.getElementById('markdown-content');

    if (!contentContainer) {
        return;
    }

    // Get Markdown file path from HTML
    const markdownFile = contentContainer.dataset.markdown;

    if (!markdownFile) {
        contentContainer.textContent = 'Markdown file path is missing';
        return;
    }

    fetch(markdownFile)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Markdown file not found: ' + markdownFile);
            }

            return response.text();
        })
        .then(function (markdown) {
            if (typeof marked !== 'undefined') {
                contentContainer.innerHTML = marked.parse(markdown);
            } else {
                contentContainer.textContent = markdown;
            }
        })
        .catch(function (error) {
            contentContainer.textContent = error.message;
            console.error(error);
        });

});