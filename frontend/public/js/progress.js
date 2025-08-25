document.addEventListener('DOMContentLoaded', function() {
    const goalForm = document.getElementById('goalForm');
    
    goalForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const goalType = document.getElementById('goalType').value;
        const targetValue = document.getElementById('targetValue').value;
        const timeline = document.getElementById('timeline').value;
        
        // In a real app, you would send this data to the server
        console.log('New goal set:', { goalType, targetValue, timeline });
        
        // Show success message
        alert(`New ${goalType.replace('_', ' ')} goal set: ${targetValue} in ${timeline} weeks`);
        
        // Reset form
        goalForm.reset();
    });
    
    // Simulate progress updates (in a real app, this would come from the server)
    setInterval(() => {
        const stepProgress = document.querySelector('.progress-section:nth-child(3) .progress-fill');
        const currentWidth = parseInt(stepProgress.style.width);
        const newWidth = Math.min(100, currentWidth + 1);
        stepProgress.style.width = `${newWidth}%`;
        
        const progressText = document.querySelector('.progress-section:nth-child(3) .progress-text');
        progressText.textContent = `${newWidth}% of goal achieved`;
    }, 3000);
});