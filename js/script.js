
// Resume PDF Download

const resumeButton = document.getElementById("downloadResume");

if (resumeButton) {
    resumeButton.addEventListener("click", function() {
        window.print();
    });
}

// Bio-data PDF Download

const biodataButton = document.getElementById("downloadBiodata");

if (biodataButton) {
    biodataButton.addEventListener("click", function() {
        window.print();
    });
}
