document.addEventListener('DOMContentLoaded', function() {
    const profileForm = document.getElementById('profileForm');
    const profileName = document.querySelector('.profile-name');
    const profileEmail = document.querySelector('.profile-email');
    
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const age = document.getElementById('age').value;
        const height = document.getElementById('height').value;
        const weight = document.getElementById('weight').value;
        const goal = document.getElementById('goal').value;
        
        // Update profile display
        profileName.textContent = fullName;
        profileEmail.textContent = email;
        
        // In a real app, you would send this data to the server
        console.log('Profile updated:', { fullName, email, age, height, weight, goal });
        
        // Show success message
        alert('Profile updated successfully!');
    });
});