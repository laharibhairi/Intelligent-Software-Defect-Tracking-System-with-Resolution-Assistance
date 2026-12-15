document.addEventListener("DOMContentLoaded", function () {

    const featureTabs = document.querySelectorAll(".feature-tab");
    const featureTitle = document.getElementById("feature-title");
    const featureText = document.getElementById("feature-text");
    const featureVisual = document.getElementById("feature-visual");

    const featureContent = {

        workflow: {
            title: "Connect your entire workflow",
            description:
                "Stop juggling disparate tools and spreadsheets. IntelliTrack brings your defect tracking, sprints, and resolution workflows into one unified platform, keeping all project data, communication, and progress in one place.",
            symbol: "◎",
            caption: "One unified workflow"
        },

        coordination: {
            title: "Coordinate teams with speed",
            description:
                "Bring developers, testers, reporters and administrators together. Track ownership, communicate updates and coordinate issue resolution efficiently through one collaborative workspace.",
            symbol: "ϟ",
            caption: "Better team coordination"
        },

        rework: {
            title: "Eliminate rework",
            description:
                "Keep issue details, comments, activity history and resolution updates organized. Reduce repeated work and help your team move from reporting to verification with greater clarity.",
            symbol: "▱",
            caption: "Simplified issue management"
        },

        scaling: {
            title: "Scale your success without limits",
            description:
                "Understand project performance through dashboards, issue analytics and progress insights. Identify bottlenecks and make informed decisions as your projects grow.",
            symbol: "▥",
            caption: "Insights for better decisions"
        }
    };

    function activateFeature(tab) {

        const featureKey = tab.dataset.feature;
        const content = featureContent[featureKey];

        if (!content) return;

        featureTabs.forEach(function (item) {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        featureTitle.textContent = content.title;
        featureText.textContent = content.description;

        featureVisual.querySelector(".visual-symbol").textContent =
            content.symbol;

        featureVisual.querySelector(".visual-caption").textContent =
            content.caption;
    }

    featureTabs.forEach(function (tab) {

        // Change content when mouse enters
        tab.addEventListener("mouseenter", function () {
            activateFeature(tab);
        });

        // Support clicking and mobile devices
        tab.addEventListener("click", function () {
            activateFeature(tab);
        });

        // Keyboard accessibility
        tab.addEventListener("focus", function () {
            activateFeature(tab);
        });

    });

});