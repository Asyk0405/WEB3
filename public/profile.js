document.addEventListener('DOMContentLoaded', async () => {
    const userStr = localStorage.getItem('user');

    if (!userStr) {
        window.location.href = 'login.html';
        return;
    }

    const user = JSON.parse(userStr);
    const userId = user.id;

    try {
        const response = await fetch('/profile', {
            method: 'GET'
        });

        if (response.ok) {
            const data = await response.json();
            const profile = data.user;
            const profileData = data.profile;

            document.getElementById('username').textContent = profile.username;
            document.getElementById('email').textContent = profile.email;
            document.getElementById('joined').textContent = new Date(profile.created_at).toLocaleDateString();

            // Display profile picture
            const profilePic = document.getElementById('profilePicture');
            if (profileData.photo) {
                profilePic.src = `data:image/jpeg;base64,${profileData.photo}`;
            } else {
                profilePic.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.username)}&size=120&background=6366f1&color=fff`;
            }

            document.getElementById('loading').style.display = 'none';
            document.getElementById('profile-content').style.display = 'block';
        } else {
            throw new Error('Failed to fetch profile');
        }
    } catch (err) {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('error-msg').textContent = 'Could not load profile data. Please login again.';
        document.getElementById('error-msg').style.display = 'block';
    }

    // Handle profile picture upload
    document.getElementById('photoInput').addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const uploadStatus = document.getElementById('uploadStatus');
        uploadStatus.textContent = 'Uploading...';
        uploadStatus.style.color = 'var(--primary)';

        const formData = new FormData();
        formData.append('photo', file);

        try {
            const response = await fetch('/profile/picture', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (response.ok) {
                // Update the displayed image
                document.getElementById('profilePicture').src = `data:image/jpeg;base64,${result.photo}`;
                uploadStatus.textContent = '✓ Picture updated!';
                uploadStatus.style.color = '#10b981';
                setTimeout(() => {
                    uploadStatus.textContent = '';
                }, 3000);
            } else {
                uploadStatus.textContent = '✗ ' + result.message;
                uploadStatus.style.color = '#ef4444';
            }
        } catch (err) {
            uploadStatus.textContent = '✗ Upload failed';
            uploadStatus.style.color = '#ef4444';
        }
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    });
});
