document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // 1. PERSONAL REPORTER STATUS CHART
    // ==========================================

    const chartCanvas = document.getElementById('reporterStatusChart');

    if (chartCanvas && window.IntelliChart) {

        const open = Number(chartCanvas.dataset.open) || 0;
        const progress = Number(chartCanvas.dataset.progress) || 0;
        const verification = Number(chartCanvas.dataset.verification) || 0;
        const resolved = Number(chartCanvas.dataset.resolved) || 0;

        const labels = [
            'Open',
            'In Progress',
            'Awaiting Verification',
            'Resolved'
        ];

        const values = [
            open,
            progress,
            verification,
            resolved
        ];

        const colors = [
            '#EC4899', // Critical - Pink
            '#F59E0B', // Major - Orange
            '#8B5CF6', // Minor - Purple
            '#38BDF8'  // Trivial - Blue
        ];

        new window.IntelliChart(chartCanvas, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: colors
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animationDuration: 1400
            }
        });

    }

    // ==========================================
    // 2. REPORTER ISSUE REPORTING TRENDS
    // ==========================================

    const trendsCanvas = document.getElementById('reporterIssueTrends');

    if (trendsCanvas && window.IntelliChart) {

        async function loadReporterTrends() {
            try {
                const response = await fetch('/api/reporter/issue-trends');

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const data = await response.json();

                if (!data.success || !data.labels) {
                    console.warn('No reporter trend data available.');
                    return;
                }

                new window.IntelliChart(trendsCanvas, {
                    type: 'line',
                    data: {
                        labels: data.labels,
                        datasets: [
                            {
                                label: 'Reported Issues',
                                data: data.reported,
                                borderColor: '#8B5CF6'
                            },
                            {
                                label: 'Resolved Issues',
                                data: data.resolved,
                                borderColor: '#EC4899'
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false
                    }
                });

            } catch (error) {
                console.error('Reporter trends loading failed:', error);
            }
        }

        loadReporterTrends();
    }

    // ==========================================
    // 3. REPORTER ISSUE SEARCH AND FILTER
    // ==========================================

    const searchInput = document.getElementById('reporterIssuesSearch');
    const statusFilter = document.getElementById('reporterStatusFilter');
    const emptyMessage = document.getElementById('reporterFilterEmpty');

    const recentIssuesSection = document.querySelector('.reporter-issue-filters');

    if (!searchInput || !statusFilter || !recentIssuesSection) {
        return;
    }

    const recentIssuesContainer = recentIssuesSection.parentElement;

    const rows = recentIssuesContainer.querySelectorAll(
        'tr.reporter-issue-row'
    );

    function filterIssues() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const selectedStatus = statusFilter.value.toLowerCase();

        let visibleCount = 0;

        rows.forEach(function (row) {
            const issueText = (row.dataset.search || '').toLowerCase();
            const issueStatus = (row.dataset.status || '').toLowerCase();

            const matchesSearch = issueText.includes(searchTerm);
            const matchesStatus =
                !selectedStatus || issueStatus === selectedStatus;

            const shouldShow = matchesSearch && matchesStatus;

            row.style.display = shouldShow ? '' : 'none';

            if (shouldShow) {
                visibleCount++;
            }
        });

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount > 0;
        }
    }

    searchInput.addEventListener('input', filterIssues);
    statusFilter.addEventListener('change', filterIssues);
});

// Interactive Reporter KPI Cards
document.querySelectorAll(
    '.reporter-metrics-grid .stat-card'
).forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll(
            '.reporter-metrics-grid .stat-card'
        ).forEach(item => {
            item.classList.remove('is-active');
        });

        card.classList.add('is-active');
    });
});

// ==========================================
// ISSUE PRIORITY DISTRIBUTION CHART
// ==========================================

function initReporterPriorityChart() {
    const canvas = document.getElementById('reporterPriorityChart');

    if (!canvas || !window.IntelliChart) {
        return;
    }

    const critical = Number(canvas.dataset.critical) || 0;
    const major = Number(canvas.dataset.major) || 0;
    const minor = Number(canvas.dataset.minor) || 0;
    const trivial = Number(canvas.dataset.trivial) || 0;

    const labels = [
        'Critical',
        'Major',
        'Minor',
        'Trivial'
    ];

    const values = [
        critical,
        major,
        minor,
        trivial
    ];

    const colors = [
        '#EC4899',
        '#F59E0B',
        '#8B5CF6',
        '#38BDF8'
    ];

    new window.IntelliChart(canvas, {
        type: 'bar',

        data: {
            labels: labels,
            datasets: [{
                label: 'Issues',
                data: values,
                backgroundColor: colors
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y'
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener(
        'DOMContentLoaded',
        initReporterPriorityChart
    );
} else {
    initReporterPriorityChart();
}
